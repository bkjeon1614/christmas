(()=>{var m$=2;var zJ=1,v8=2,l$=0;var a8=2;var d$=1,c$=2,n$=3,BJ=4;var s$=6,i$=7;var _J=1000;var F6=1016;var LJ="srgb",CJ="srgb-linear";var o$="srgb";var jZ=35048;class c6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var J5=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],SQ=1234567,i9=Math.PI/180,e9=180/Math.PI;function d5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(J5[J&255]+J5[J>>8&255]+J5[J>>16&255]+J5[J>>24&255]+"-"+J5[Z&255]+J5[Z>>8&255]+"-"+J5[Z>>16&15|64]+J5[Z>>24&255]+"-"+J5[Q&63|128]+J5[Q>>8&255]+"-"+J5[Q>>16&255]+J5[Q>>24&255]+J5[$&255]+J5[$>>8&255]+J5[$>>16&255]+J5[$>>24&255]).toLowerCase()}function o8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function xZ(J,Z){return(J%Z+Z)%Z}function L4(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function C4(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function o9(J,Z,Q){return(1-Q)*J+Q*Z}function P4(J,Z,Q,$){return o9(J,Z,1-Math.exp(-Q*$))}function A4(J,Z=1){return Z-Math.abs(xZ(J,Z*2)-Z)}function I4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function k4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function w4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function T4(J,Z){return J+Math.random()*(Z-J)}function S4(J){return J*(0.5-Math.random())}function v4(J){if(J!==void 0)SQ=J;let Z=SQ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function j4(J){return J*i9}function x4(J){return J*e9}function y4(J){return(J&J-1)===0&&J!==0}function f4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function h4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function b4(J,Z,Q,$,W){let{cos:Y,sin:X}=Math,K=Y(Q/2),H=X(Q/2),U=Y((Z+$)/2),q=X((Z+$)/2),G=Y((Z-$)/2),V=X((Z-$)/2),D=Y(($-Z)/2),O=X(($-Z)/2);switch(W){case"XYX":J.set(K*q,H*G,H*V,K*U);break;case"YZY":J.set(H*V,K*q,H*G,K*U);break;case"ZXZ":J.set(H*G,H*V,K*q,K*U);break;case"XZX":J.set(K*q,H*O,H*D,K*U);break;case"YXY":J.set(H*D,K*q,H*O,K*U);break;case"ZYZ":J.set(H*O,H*D,K*q,K*U);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function f5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function z8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var Y7={DEG2RAD:i9,RAD2DEG:e9,generateUUID:d5,clamp:o8,euclideanModulo:xZ,mapLinear:L4,inverseLerp:C4,lerp:o9,damp:P4,pingpong:A4,smoothstep:I4,smootherstep:k4,randInt:w4,randFloat:T4,randFloatSpread:S4,seededRandom:v4,degToRad:j4,radToDeg:x4,isPowerOfTwo:y4,ceilPowerOfTwo:f4,floorPowerOfTwo:h4,setQuaternionFromProperEuler:b4,normalize:z8,denormalize:f5};class $0{constructor(J=0,Z=0){$0.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(o8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Y8{constructor(J,Z,Q,$,W,Y,X,K,H){if(Y8.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,H)}set(J,Z,Q,$,W,Y,X,K,H){let U=this.elements;return U[0]=J,U[1]=$,U[2]=X,U[3]=Z,U[4]=W,U[5]=K,U[6]=Q,U[7]=Y,U[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[3],K=Q[6],H=Q[1],U=Q[4],q=Q[7],G=Q[2],V=Q[5],D=Q[8],O=$[0],R=$[3],N=$[6],F=$[1],C=$[4],E=$[7],B=$[2],S=$[5],_=$[8];return W[0]=Y*O+X*F+K*B,W[3]=Y*R+X*C+K*S,W[6]=Y*N+X*E+K*_,W[1]=H*O+U*F+q*B,W[4]=H*R+U*C+q*S,W[7]=H*N+U*E+q*_,W[2]=G*O+V*F+D*B,W[5]=G*R+V*C+D*S,W[8]=G*N+V*E+D*_,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8];return Z*Y*U-Z*X*H-Q*W*U+Q*X*K+$*W*H-$*Y*K}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8],q=U*Y-X*H,G=X*K-U*W,V=H*W-Y*K,D=Z*q+Q*G+$*V;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let O=1/D;return J[0]=q*O,J[1]=($*H-U*Q)*O,J[2]=(X*Q-$*Y)*O,J[3]=G*O,J[4]=(U*Z-$*K)*O,J[5]=($*W-X*Z)*O,J[6]=V*O,J[7]=(Q*K-H*Z)*O,J[8]=(Y*Z-Q*W)*O,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,X){let K=Math.cos(W),H=Math.sin(W);return this.set(Q*K,Q*H,-Q*(K*Y+H*X)+Y+J,-$*H,$*K,-$*(-H*Y+K*X)+X+Z,0,0,1),this}scale(J,Z){return this.premultiply(oJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(oJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(oJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var oJ=new Y8;function a$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function DJ(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function p4(){let J=DJ("canvas");return J.style.display="block",J}var vQ={};function n9(J){if(J in vQ)return;vQ[J]=!0,console.warn(J)}function g4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function u4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function m4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var N8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=t5(J.r),J.g=t5(J.g),J.b=t5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=B9(J.r),J.g=B9(J.g),J.b=B9(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function t5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B9(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var jQ=[0.64,0.33,0.3,0.6,0.15,0.06],xQ=[0.2126,0.7152,0.0722],yQ=[0.3127,0.329],fQ=new Y8().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),hQ=new Y8().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);N8.define({["srgb-linear"]:{primaries:jQ,whitePoint:yQ,transfer:"linear",toXYZ:fQ,fromXYZ:hQ,luminanceCoefficients:xQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:jQ,whitePoint:yQ,transfer:"srgb",toXYZ:fQ,fromXYZ:hQ,luminanceCoefficients:xQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var Z9;class r${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(Z9===void 0)Z9=DJ("canvas");Z9.width=J.width,Z9.height=J.height;let Q=Z9.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=Z9}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=DJ("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=t5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(t5(Z[Q]/255)*255);else Z[Q]=t5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var l4=0;class yZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l4++}),this.uuid=d5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,X=$.length;Y<X;Y++)if($[Y].isDataTexture)W.push(aJ($[Y].image));else W.push(aJ($[Y]))}else W=aJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function aJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return r$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var d4=0;class Q5 extends c6{constructor(J=Q5.DEFAULT_IMAGE,Z=Q5.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,X=1023,K=1009,H=Q5.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:d4++}),this.uuid=d5(),this.name="",this.source=new yZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=H,this.format=X,this.internalFormat=null,this.type=K,this.offset=new $0(0,0),this.repeat=new $0(1,1),this.center=new $0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y8,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}Q5.DEFAULT_IMAGE=null;Q5.DEFAULT_MAPPING=300;Q5.DEFAULT_ANISOTROPY=1;class L8{constructor(J=0,Z=0,Q=0,$=1){L8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,X=0.1,K=J.elements,H=K[0],U=K[4],q=K[8],G=K[1],V=K[5],D=K[9],O=K[2],R=K[6],N=K[10];if(Math.abs(U-G)<0.01&&Math.abs(q-O)<0.01&&Math.abs(D-R)<0.01){if(Math.abs(U+G)<0.1&&Math.abs(q+O)<0.1&&Math.abs(D+R)<0.1&&Math.abs(H+V+N-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let C=(H+1)/2,E=(V+1)/2,B=(N+1)/2,S=(U+G)/4,_=(q+O)/4,P=(D+R)/4;if(C>E&&C>B)if(C<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(C),$=S/Q,W=_/Q;else if(E>B)if(E<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(E),Q=S/$,W=P/$;else if(B<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(B),Q=_/W,$=P/W;return this.set(Q,$,W,Z),this}let F=Math.sqrt((R-D)*(R-D)+(q-O)*(q-O)+(G-U)*(G-U));if(Math.abs(F)<0.001)F=1;return this.x=(R-D)/F,this.y=(q-O)/F,this.z=(G-U)/F,this.w=Math.acos((H+V+N-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t$ extends c6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new L8(0,0,J,Z),this.scissorTest=!1,this.viewport=new L8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new Q5($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let X=0;X<Y;X++)this.textures[X]=W.clone(),this.textures[X].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new yZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $5 extends t${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class fZ extends Q5{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class e$ extends Q5{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class e5{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,X){let K=Q[$+0],H=Q[$+1],U=Q[$+2],q=Q[$+3],G=W[Y+0],V=W[Y+1],D=W[Y+2],O=W[Y+3];if(X===0){J[Z+0]=K,J[Z+1]=H,J[Z+2]=U,J[Z+3]=q;return}if(X===1){J[Z+0]=G,J[Z+1]=V,J[Z+2]=D,J[Z+3]=O;return}if(q!==O||K!==G||H!==V||U!==D){let R=1-X,N=K*G+H*V+U*D+q*O,F=N>=0?1:-1,C=1-N*N;if(C>Number.EPSILON){let B=Math.sqrt(C),S=Math.atan2(B,N*F);R=Math.sin(R*S)/B,X=Math.sin(X*S)/B}let E=X*F;if(K=K*R+G*E,H=H*R+V*E,U=U*R+D*E,q=q*R+O*E,R===1-X){let B=1/Math.sqrt(K*K+H*H+U*U+q*q);K*=B,H*=B,U*=B,q*=B}}J[Z]=K,J[Z+1]=H,J[Z+2]=U,J[Z+3]=q}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let X=Q[$],K=Q[$+1],H=Q[$+2],U=Q[$+3],q=W[Y],G=W[Y+1],V=W[Y+2],D=W[Y+3];return J[Z]=X*D+U*q+K*V-H*G,J[Z+1]=K*D+U*G+H*q-X*V,J[Z+2]=H*D+U*V+X*G-K*q,J[Z+3]=U*D-X*q-K*G-H*V,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,X=Math.cos,K=Math.sin,H=X(Q/2),U=X($/2),q=X(W/2),G=K(Q/2),V=K($/2),D=K(W/2);switch(Y){case"XYZ":this._x=G*U*q+H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q-G*V*D;break;case"YXZ":this._x=G*U*q+H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q+G*V*D;break;case"ZXY":this._x=G*U*q-H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q-G*V*D;break;case"ZYX":this._x=G*U*q-H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q+G*V*D;break;case"YZX":this._x=G*U*q+H*V*D,this._y=H*V*q+G*U*D,this._z=H*U*D-G*V*q,this._w=H*U*q-G*V*D;break;case"XZY":this._x=G*U*q-H*V*D,this._y=H*V*q-G*U*D,this._z=H*U*D+G*V*q,this._w=H*U*q+G*V*D;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],X=Z[5],K=Z[9],H=Z[2],U=Z[6],q=Z[10],G=Q+X+q;if(G>0){let V=0.5/Math.sqrt(G+1);this._w=0.25/V,this._x=(U-K)*V,this._y=(W-H)*V,this._z=(Y-$)*V}else if(Q>X&&Q>q){let V=2*Math.sqrt(1+Q-X-q);this._w=(U-K)/V,this._x=0.25*V,this._y=($+Y)/V,this._z=(W+H)/V}else if(X>q){let V=2*Math.sqrt(1+X-Q-q);this._w=(W-H)/V,this._x=($+Y)/V,this._y=0.25*V,this._z=(K+U)/V}else{let V=2*Math.sqrt(1+q-Q-X);this._w=(Y-$)/V,this._x=(W+H)/V,this._y=(K+U)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(o8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,X=Z._x,K=Z._y,H=Z._z,U=Z._w;return this._x=Q*U+Y*X+$*H-W*K,this._y=$*U+Y*K+W*X-Q*H,this._z=W*U+Y*H+Q*K-$*X,this._w=Y*U-Q*X-$*K-W*H,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,X=Y*J._w+Q*J._x+$*J._y+W*J._z;if(X<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,X=-X;else this.copy(J);if(X>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let K=1-X*X;if(K<=Number.EPSILON){let V=1-Z;return this._w=V*Y+Z*this._w,this._x=V*Q+Z*this._x,this._y=V*$+Z*this._y,this._z=V*W+Z*this._z,this.normalize(),this}let H=Math.sqrt(K),U=Math.atan2(H,X),q=Math.sin((1-Z)*U)/H,G=Math.sin(Z*U)/H;return this._w=Y*q+this._w*G,this._x=Q*q+this._x*G,this._y=$*q+this._y*G,this._z=W*q+this._z*G,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(J=0,Z=0,Q=0){A.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(bQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(bQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,X=J.z,K=J.w,H=2*(Y*$-X*Q),U=2*(X*Z-W*$),q=2*(W*Q-Y*Z);return this.x=Z+K*H+Y*q-X*U,this.y=Q+K*U+X*H-W*q,this.z=$+K*q+W*U-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,X=Z.y,K=Z.z;return this.x=$*K-W*X,this.y=W*Y-Q*K,this.z=Q*X-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return rJ.copy(this).projectOnVector(J),this.sub(rJ)}reflect(J){return this.sub(rJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(o8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var rJ=new A,bQ=new e5;class D6{constructor(J=new A(1/0,1/0,1/0),Z=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(j5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(j5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=j5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,X=W.count;Y<X;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,j5);else j5.fromBufferAttribute(W,Y);j5.applyMatrix4(J.matrixWorld),this.expandByPoint(j5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();y7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();y7.copy(Q.boundingBox)}y7.applyMatrix4(J.matrixWorld),this.union(y7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,j5),j5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(y9),f7.subVectors(this.max,y9),Q9.subVectors(J.a,y9),$9.subVectors(J.b,y9),W9.subVectors(J.c,y9),X6.subVectors($9,Q9),K6.subVectors(W9,$9),f6.subVectors(Q9,W9);let Z=[0,-X6.z,X6.y,0,-K6.z,K6.y,0,-f6.z,f6.y,X6.z,0,-X6.x,K6.z,0,-K6.x,f6.z,0,-f6.x,-X6.y,X6.x,0,-K6.y,K6.x,0,-f6.y,f6.x,0];if(!tJ(Z,Q9,$9,W9,f7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!tJ(Z,Q9,$9,W9,f7))return!1;return h7.crossVectors(X6,K6),Z=[h7.x,h7.y,h7.z],tJ(Z,Q9,$9,W9,f7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,j5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(j5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return s5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),s5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),s5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),s5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),s5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),s5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),s5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),s5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(s5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var s5=[new A,new A,new A,new A,new A,new A,new A,new A],j5=new A,y7=new D6,Q9=new A,$9=new A,W9=new A,X6=new A,K6=new A,f6=new A,y9=new A,f7=new A,h7=new A,h6=new A;function tJ(J,Z,Q,$,W){for(let Y=0,X=J.length-3;Y<=X;Y+=3){h6.fromArray(J,Y);let K=W.x*Math.abs(h6.x)+W.y*Math.abs(h6.y)+W.z*Math.abs(h6.z),H=Z.dot(h6),U=Q.dot(h6),q=$.dot(h6);if(Math.max(-Math.max(H,U,q),Math.min(H,U,q))>K)return!1}return!0}var c4=new D6,f9=new A,eJ=new A;class N6{constructor(J=new A,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else c4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;f9.subVectors(J,this.center);let Z=f9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(f9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else eJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(f9.copy(J.center).add(eJ)),this.expandByPoint(f9.copy(J.center).sub(eJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var i5=new A,JZ=new A,b7=new A,q6=new A,ZZ=new A,p7=new A,QZ=new A;class X7{constructor(J=new A,Z=new A(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,i5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=i5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return i5.copy(this.origin).addScaledVector(this.direction,Z),i5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){JZ.copy(J).add(Z).multiplyScalar(0.5),b7.copy(Z).sub(J).normalize(),q6.copy(this.origin).sub(JZ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(b7),X=q6.dot(this.direction),K=-q6.dot(b7),H=q6.lengthSq(),U=Math.abs(1-Y*Y),q,G,V,D;if(U>0)if(q=Y*K-X,G=Y*X-K,D=W*U,q>=0)if(G>=-D)if(G<=D){let O=1/U;q*=O,G*=O,V=q*(q+Y*G+2*X)+G*(Y*q+G+2*K)+H}else G=W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;else G=-W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;else if(G<=-D)q=Math.max(0,-(-Y*W+X)),G=q>0?-W:Math.min(Math.max(-W,-K),W),V=-q*q+G*(G+2*K)+H;else if(G<=D)q=0,G=Math.min(Math.max(-W,-K),W),V=G*(G+2*K)+H;else q=Math.max(0,-(Y*W+X)),G=q>0?W:Math.min(Math.max(-W,-K),W),V=-q*q+G*(G+2*K)+H;else G=Y>0?-W:W,q=Math.max(0,-(Y*G+X)),V=-q*q+G*(G+2*K)+H;if(Q)Q.copy(this.origin).addScaledVector(this.direction,q);if($)$.copy(JZ).addScaledVector(b7,G);return V}intersectSphere(J,Z){i5.subVectors(J.center,this.origin);let Q=i5.dot(this.direction),$=i5.dot(i5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),X=Q-Y,K=Q+Y;if(K<0)return null;if(X<0)return this.at(K,Z);return this.at(X,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,X,K,H=1/this.direction.x,U=1/this.direction.y,q=1/this.direction.z,G=this.origin;if(H>=0)Q=(J.min.x-G.x)*H,$=(J.max.x-G.x)*H;else Q=(J.max.x-G.x)*H,$=(J.min.x-G.x)*H;if(U>=0)W=(J.min.y-G.y)*U,Y=(J.max.y-G.y)*U;else W=(J.max.y-G.y)*U,Y=(J.min.y-G.y)*U;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(q>=0)X=(J.min.z-G.z)*q,K=(J.max.z-G.z)*q;else X=(J.max.z-G.z)*q,K=(J.min.z-G.z)*q;if(Q>K||X>$)return null;if(X>Q||Q!==Q)Q=X;if(K<$||$!==$)$=K;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,i5)!==null}intersectTriangle(J,Z,Q,$,W){ZZ.subVectors(Z,J),p7.subVectors(Q,J),QZ.crossVectors(ZZ,p7);let Y=this.direction.dot(QZ),X;if(Y>0){if($)return null;X=1}else if(Y<0)X=-1,Y=-Y;else return null;q6.subVectors(this.origin,J);let K=X*this.direction.dot(p7.crossVectors(q6,p7));if(K<0)return null;let H=X*this.direction.dot(ZZ.cross(q6));if(H<0)return null;if(K+H>Y)return null;let U=-X*q6.dot(QZ);if(U<0)return null;return this.at(U/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class O8{constructor(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R){if(O8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R)}set(J,Z,Q,$,W,Y,X,K,H,U,q,G,V,D,O,R){let N=this.elements;return N[0]=J,N[4]=Z,N[8]=Q,N[12]=$,N[1]=W,N[5]=Y,N[9]=X,N[13]=K,N[2]=H,N[6]=U,N[10]=q,N[14]=G,N[3]=V,N[7]=D,N[11]=O,N[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new O8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/Y9.setFromMatrixColumn(J,0).length(),W=1/Y9.setFromMatrixColumn(J,1).length(),Y=1/Y9.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),X=Math.sin(Q),K=Math.cos($),H=Math.sin($),U=Math.cos(W),q=Math.sin(W);if(J.order==="XYZ"){let G=Y*U,V=Y*q,D=X*U,O=X*q;Z[0]=K*U,Z[4]=-K*q,Z[8]=H,Z[1]=V+D*H,Z[5]=G-O*H,Z[9]=-X*K,Z[2]=O-G*H,Z[6]=D+V*H,Z[10]=Y*K}else if(J.order==="YXZ"){let G=K*U,V=K*q,D=H*U,O=H*q;Z[0]=G+O*X,Z[4]=D*X-V,Z[8]=Y*H,Z[1]=Y*q,Z[5]=Y*U,Z[9]=-X,Z[2]=V*X-D,Z[6]=O+G*X,Z[10]=Y*K}else if(J.order==="ZXY"){let G=K*U,V=K*q,D=H*U,O=H*q;Z[0]=G-O*X,Z[4]=-Y*q,Z[8]=D+V*X,Z[1]=V+D*X,Z[5]=Y*U,Z[9]=O-G*X,Z[2]=-Y*H,Z[6]=X,Z[10]=Y*K}else if(J.order==="ZYX"){let G=Y*U,V=Y*q,D=X*U,O=X*q;Z[0]=K*U,Z[4]=D*H-V,Z[8]=G*H+O,Z[1]=K*q,Z[5]=O*H+G,Z[9]=V*H-D,Z[2]=-H,Z[6]=X*K,Z[10]=Y*K}else if(J.order==="YZX"){let G=Y*K,V=Y*H,D=X*K,O=X*H;Z[0]=K*U,Z[4]=O-G*q,Z[8]=D*q+V,Z[1]=q,Z[5]=Y*U,Z[9]=-X*U,Z[2]=-H*U,Z[6]=V*q+D,Z[10]=G-O*q}else if(J.order==="XZY"){let G=Y*K,V=Y*H,D=X*K,O=X*H;Z[0]=K*U,Z[4]=-q,Z[8]=H*U,Z[1]=G*q+O,Z[5]=Y*U,Z[9]=V*q-D,Z[2]=D*q-V,Z[6]=X*U,Z[10]=O*q+G}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(n4,J,s4)}lookAt(J,Z,Q){let $=this.elements;if(D5.subVectors(J,Z),D5.lengthSq()===0)D5.z=1;if(D5.normalize(),H6.crossVectors(Q,D5),H6.lengthSq()===0){if(Math.abs(Q.z)===1)D5.x+=0.0001;else D5.z+=0.0001;D5.normalize(),H6.crossVectors(Q,D5)}return H6.normalize(),g7.crossVectors(D5,H6),$[0]=H6.x,$[4]=g7.x,$[8]=D5.x,$[1]=H6.y,$[5]=g7.y,$[9]=D5.y,$[2]=H6.z,$[6]=g7.z,$[10]=D5.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],X=Q[4],K=Q[8],H=Q[12],U=Q[1],q=Q[5],G=Q[9],V=Q[13],D=Q[2],O=Q[6],R=Q[10],N=Q[14],F=Q[3],C=Q[7],E=Q[11],B=Q[15],S=$[0],_=$[4],P=$[8],v=$[12],M=$[1],z=$[5],T=$[9],f=$[13],h=$[2],l=$[6],c=$[10],r=$[14],V0=$[3],o=$[7],q0=$[11],L0=$[15];return W[0]=Y*S+X*M+K*h+H*V0,W[4]=Y*_+X*z+K*l+H*o,W[8]=Y*P+X*T+K*c+H*q0,W[12]=Y*v+X*f+K*r+H*L0,W[1]=U*S+q*M+G*h+V*V0,W[5]=U*_+q*z+G*l+V*o,W[9]=U*P+q*T+G*c+V*q0,W[13]=U*v+q*f+G*r+V*L0,W[2]=D*S+O*M+R*h+N*V0,W[6]=D*_+O*z+R*l+N*o,W[10]=D*P+O*T+R*c+N*q0,W[14]=D*v+O*f+R*r+N*L0,W[3]=F*S+C*M+E*h+B*V0,W[7]=F*_+C*z+E*l+B*o,W[11]=F*P+C*T+E*c+B*q0,W[15]=F*v+C*f+E*r+B*L0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],X=J[5],K=J[9],H=J[13],U=J[2],q=J[6],G=J[10],V=J[14],D=J[3],O=J[7],R=J[11],N=J[15];return D*(+W*K*q-$*H*q-W*X*G+Q*H*G+$*X*V-Q*K*V)+O*(+Z*K*V-Z*H*G+W*Y*G-$*Y*V+$*H*U-W*K*U)+R*(+Z*H*q-Z*X*V-W*Y*q+Q*Y*V+W*X*U-Q*H*U)+N*(-$*X*U-Z*K*q+Z*X*G+$*Y*q-Q*Y*G+Q*K*U)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],X=J[5],K=J[6],H=J[7],U=J[8],q=J[9],G=J[10],V=J[11],D=J[12],O=J[13],R=J[14],N=J[15],F=q*R*H-O*G*H+O*K*V-X*R*V-q*K*N+X*G*N,C=D*G*H-U*R*H-D*K*V+Y*R*V+U*K*N-Y*G*N,E=U*O*H-D*q*H+D*X*V-Y*O*V-U*X*N+Y*q*N,B=D*q*K-U*O*K-D*X*G+Y*O*G+U*X*R-Y*q*R,S=Z*F+Q*C+$*E+W*B;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return J[0]=F*_,J[1]=(O*G*W-q*R*W-O*$*V+Q*R*V+q*$*N-Q*G*N)*_,J[2]=(X*R*W-O*K*W+O*$*H-Q*R*H-X*$*N+Q*K*N)*_,J[3]=(q*K*W-X*G*W-q*$*H+Q*G*H+X*$*V-Q*K*V)*_,J[4]=C*_,J[5]=(U*R*W-D*G*W+D*$*V-Z*R*V-U*$*N+Z*G*N)*_,J[6]=(D*K*W-Y*R*W-D*$*H+Z*R*H+Y*$*N-Z*K*N)*_,J[7]=(Y*G*W-U*K*W+U*$*H-Z*G*H-Y*$*V+Z*K*V)*_,J[8]=E*_,J[9]=(D*q*W-U*O*W-D*Q*V+Z*O*V+U*Q*N-Z*q*N)*_,J[10]=(Y*O*W-D*X*W+D*Q*H-Z*O*H-Y*Q*N+Z*X*N)*_,J[11]=(U*X*W-Y*q*W-U*Q*H+Z*q*H+Y*Q*V-Z*X*V)*_,J[12]=B*_,J[13]=(U*O*$-D*q*$+D*Q*G-Z*O*G-U*Q*R+Z*q*R)*_,J[14]=(D*X*$-Y*O*$-D*Q*K+Z*O*K+Y*Q*R-Z*X*R)*_,J[15]=(Y*q*$-U*X*$+U*Q*K-Z*q*K-Y*Q*G+Z*X*G)*_,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,X=J.y,K=J.z,H=W*Y,U=W*X;return this.set(H*Y+Q,H*X-$*K,H*K+$*X,0,H*X+$*K,U*X+Q,U*K-$*Y,0,H*K-$*X,U*K+$*Y,W*K*K+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,X=Z._z,K=Z._w,H=W+W,U=Y+Y,q=X+X,G=W*H,V=W*U,D=W*q,O=Y*U,R=Y*q,N=X*q,F=K*H,C=K*U,E=K*q,B=Q.x,S=Q.y,_=Q.z;return $[0]=(1-(O+N))*B,$[1]=(V+E)*B,$[2]=(D-C)*B,$[3]=0,$[4]=(V-E)*S,$[5]=(1-(G+N))*S,$[6]=(R+F)*S,$[7]=0,$[8]=(D+C)*_,$[9]=(R-F)*_,$[10]=(1-(G+O))*_,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=Y9.set($[0],$[1],$[2]).length(),Y=Y9.set($[4],$[5],$[6]).length(),X=Y9.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],x5.copy(this);let H=1/W,U=1/Y,q=1/X;return x5.elements[0]*=H,x5.elements[1]*=H,x5.elements[2]*=H,x5.elements[4]*=U,x5.elements[5]*=U,x5.elements[6]*=U,x5.elements[8]*=q,x5.elements[9]*=q,x5.elements[10]*=q,Z.setFromRotationMatrix(x5),Q.x=W,Q.y=Y,Q.z=X,this}makePerspective(J,Z,Q,$,W,Y,X=2000){let K=this.elements,H=2*W/(Z-J),U=2*W/(Q-$),q=(Z+J)/(Z-J),G=(Q+$)/(Q-$),V,D;if(X===2000)V=-(Y+W)/(Y-W),D=-2*Y*W/(Y-W);else if(X===2001)V=-Y/(Y-W),D=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+X);return K[0]=H,K[4]=0,K[8]=q,K[12]=0,K[1]=0,K[5]=U,K[9]=G,K[13]=0,K[2]=0,K[6]=0,K[10]=V,K[14]=D,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,X=2000){let K=this.elements,H=1/(Z-J),U=1/(Q-$),q=1/(Y-W),G=(Z+J)*H,V=(Q+$)*U,D,O;if(X===2000)D=(Y+W)*q,O=-2*q;else if(X===2001)D=W*q,O=-1*q;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+X);return K[0]=2*H,K[4]=0,K[8]=0,K[12]=-G,K[1]=0,K[5]=2*U,K[9]=0,K[13]=-V,K[2]=0,K[6]=0,K[10]=O,K[14]=-D,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var Y9=new A,x5=new O8,n4=new A(0,0,0),s4=new A(1,1,1),H6=new A,g7=new A,D5=new A,pQ=new O8,gQ=new e5;class c5{constructor(J=0,Z=0,Q=0,$=c5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],X=$[8],K=$[1],H=$[5],U=$[9],q=$[2],G=$[6],V=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(o8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-U,V),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(G,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-o8(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(X,V),this._z=Math.atan2(K,H);else this._y=Math.atan2(-q,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(o8(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(-q,V),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(K,W);break;case"ZYX":if(this._y=Math.asin(-o8(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(G,V),this._z=Math.atan2(K,W);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(o8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-U,H),this._y=Math.atan2(-q,W);else this._x=0,this._y=Math.atan2(X,V);break;case"XZY":if(this._z=Math.asin(-o8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(G,H),this._y=Math.atan2(X,W);else this._x=Math.atan2(-U,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return pQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(pQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return gQ.setFromEuler(this),this.setFromQuaternion(gQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}c5.DEFAULT_ORDER="XYZ";class PJ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var i4=0,uQ=new A,X9=new e5,o5=new O8,u7=new A,h9=new A,o4=new A,a4=new e5,mQ=new A(1,0,0),lQ=new A(0,1,0),dQ=new A(0,0,1),cQ={type:"added"},r4={type:"removed"},K9={type:"childadded",child:null},$Z={type:"childremoved",child:null};class I8 extends c6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:i4++}),this.uuid=d5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=I8.DEFAULT_UP.clone();let J=new A,Z=new c5,Q=new e5,$=new A(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new O8},normalMatrix:{value:new Y8}}),this.matrix=new O8,this.matrixWorld=new O8,this.matrixAutoUpdate=I8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=I8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new PJ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return X9.setFromAxisAngle(J,Z),this.quaternion.multiply(X9),this}rotateOnWorldAxis(J,Z){return X9.setFromAxisAngle(J,Z),this.quaternion.premultiply(X9),this}rotateX(J){return this.rotateOnAxis(mQ,J)}rotateY(J){return this.rotateOnAxis(lQ,J)}rotateZ(J){return this.rotateOnAxis(dQ,J)}translateOnAxis(J,Z){return uQ.copy(J).applyQuaternion(this.quaternion),this.position.add(uQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(mQ,J)}translateY(J){return this.translateOnAxis(lQ,J)}translateZ(J){return this.translateOnAxis(dQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(o5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)u7.copy(J);else u7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),h9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)o5.lookAt(h9,u7,this.up);else o5.lookAt(u7,h9,this.up);if(this.quaternion.setFromRotationMatrix(o5),$)o5.extractRotation($.matrixWorld),X9.setFromRotationMatrix(o5),this.quaternion.premultiply(X9.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(cQ),K9.child=J,this.dispatchEvent(K9),K9.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(r4),$Z.child=J,this.dispatchEvent($Z),$Z.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),o5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),o5.multiply(J.parent.matrixWorld);return J.applyMatrix4(o5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(cQ),K9.child=J,this.dispatchEvent(K9),K9.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h9,J,o4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(h9,a4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((X)=>({boxInitialized:X.boxInitialized,boxMin:X.box.min.toArray(),boxMax:X.box.max.toArray(),sphereInitialized:X.sphereInitialized,sphereRadius:X.sphere.radius,sphereCenter:X.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(X,K){if(X[K.uuid]===void 0)X[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let X=this.geometry.parameters;if(X!==void 0&&X.shapes!==void 0){let K=X.shapes;if(Array.isArray(K))for(let H=0,U=K.length;H<U;H++){let q=K[H];W(J.shapes,q)}else W(J.shapes,K)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let X=[];for(let K=0,H=this.material.length;K<H;K++)X.push(W(J.materials,this.material[K]));$.material=X}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let X=0;X<this.children.length;X++)$.children.push(this.children[X].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let X=0;X<this.animations.length;X++){let K=this.animations[X];$.animations.push(W(J.animations,K))}}if(Z){let X=Y(J.geometries),K=Y(J.materials),H=Y(J.textures),U=Y(J.images),q=Y(J.shapes),G=Y(J.skeletons),V=Y(J.animations),D=Y(J.nodes);if(X.length>0)Q.geometries=X;if(K.length>0)Q.materials=K;if(H.length>0)Q.textures=H;if(U.length>0)Q.images=U;if(q.length>0)Q.shapes=q;if(G.length>0)Q.skeletons=G;if(V.length>0)Q.animations=V;if(D.length>0)Q.nodes=D}return Q.object=$,Q;function Y(X){let K=[];for(let H in X){let U=X[H];delete U.metadata,K.push(U)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}I8.DEFAULT_UP=new A(0,1,0);I8.DEFAULT_MATRIX_AUTO_UPDATE=!0;I8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var y5=new A,a5=new A,WZ=new A,r5=new A,q9=new A,H9=new A,nQ=new A,YZ=new A,XZ=new A,KZ=new A,qZ=new L8,HZ=new L8,UZ=new L8;class P5{constructor(J=new A,Z=new A,Q=new A){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),y5.subVectors(J,Z),$.cross(y5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){y5.subVectors($,Z),a5.subVectors(Q,Z),WZ.subVectors(J,Z);let Y=y5.dot(y5),X=y5.dot(a5),K=y5.dot(WZ),H=a5.dot(a5),U=a5.dot(WZ),q=Y*H-X*X;if(q===0)return W.set(0,0,0),null;let G=1/q,V=(H*K-X*U)*G,D=(Y*U-X*K)*G;return W.set(1-V-D,D,V)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,r5)===null)return!1;return r5.x>=0&&r5.y>=0&&r5.x+r5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,X,K){if(this.getBarycoord(J,Z,Q,$,r5)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(W,r5.x),K.addScaledVector(Y,r5.y),K.addScaledVector(X,r5.z),K}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return qZ.setScalar(0),HZ.setScalar(0),UZ.setScalar(0),qZ.fromBufferAttribute(J,Z),HZ.fromBufferAttribute(J,Q),UZ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(qZ,W.x),Y.addScaledVector(HZ,W.y),Y.addScaledVector(UZ,W.z),Y}static isFrontFacing(J,Z,Q,$){return y5.subVectors(Q,Z),a5.subVectors(J,Z),y5.cross(a5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return y5.subVectors(this.c,this.b),a5.subVectors(this.a,this.b),y5.cross(a5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return P5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return P5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return P5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return P5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return P5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,X;q9.subVectors($,Q),H9.subVectors(W,Q),YZ.subVectors(J,Q);let K=q9.dot(YZ),H=H9.dot(YZ);if(K<=0&&H<=0)return Z.copy(Q);XZ.subVectors(J,$);let U=q9.dot(XZ),q=H9.dot(XZ);if(U>=0&&q<=U)return Z.copy($);let G=K*q-U*H;if(G<=0&&K>=0&&U<=0)return Y=K/(K-U),Z.copy(Q).addScaledVector(q9,Y);KZ.subVectors(J,W);let V=q9.dot(KZ),D=H9.dot(KZ);if(D>=0&&V<=D)return Z.copy(W);let O=V*H-K*D;if(O<=0&&H>=0&&D<=0)return X=H/(H-D),Z.copy(Q).addScaledVector(H9,X);let R=U*D-V*q;if(R<=0&&q-U>=0&&V-D>=0)return nQ.subVectors(W,$),X=(q-U)/(q-U+(V-D)),Z.copy($).addScaledVector(nQ,X);let N=1/(R+O+G);return Y=O*N,X=G*N,Z.copy(Q).addScaledVector(q9,Y).addScaledVector(H9,X)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var JW={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},U6={h:0,s:0,l:0},m7={h:0,s:0,l:0};function VZ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class X0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,N8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=N8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,N8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=N8.workingColorSpace){if(J=xZ(J,1),Z=o8(Z,0,1),Q=o8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=VZ(Y,W,J+0.3333333333333333),this.g=VZ(Y,W,J),this.b=VZ(Y,W,J-0.3333333333333333)}return N8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],X=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(X))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=JW[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=t5(J.r),this.g=t5(J.g),this.b=t5(J.b),this}copyLinearToSRGB(J){return this.r=B9(J.r),this.g=B9(J.g),this.b=B9(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return N8.fromWorkingColorSpace(Z5.copy(this),J),Math.round(o8(Z5.r*255,0,255))*65536+Math.round(o8(Z5.g*255,0,255))*256+Math.round(o8(Z5.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=N8.workingColorSpace){N8.fromWorkingColorSpace(Z5.copy(this),Z);let{r:Q,g:$,b:W}=Z5,Y=Math.max(Q,$,W),X=Math.min(Q,$,W),K,H,U=(X+Y)/2;if(X===Y)K=0,H=0;else{let q=Y-X;switch(H=U<=0.5?q/(Y+X):q/(2-Y-X),Y){case Q:K=($-W)/q+($<W?6:0);break;case $:K=(W-Q)/q+2;break;case W:K=(Q-$)/q+4;break}K/=6}return J.h=K,J.s=H,J.l=U,J}getRGB(J,Z=N8.workingColorSpace){return N8.fromWorkingColorSpace(Z5.copy(this),Z),J.r=Z5.r,J.g=Z5.g,J.b=Z5.b,J}getStyle(J="srgb"){N8.fromWorkingColorSpace(Z5.copy(this),J);let{r:Z,g:Q,b:$}=Z5;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(U6),this.setHSL(U6.h+J,U6.s+Z,U6.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(U6),J.getHSL(m7);let Q=o9(U6.h,m7.h,Z),$=o9(U6.s,m7.s,Z),W=o9(U6.l,m7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Z5=new X0;X0.NAMES=JW;var t4=0;class J6 extends c6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:t4++}),this.uuid=d5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let X in W){let K=W[X];delete K.metadata,Y.push(K)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class U8 extends J6{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new X0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var g8=new A,l7=new $0;class S8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)l7.fromBufferAttribute(this,Z),l7.applyMatrix3(J),this.setXY(Z,l7.x,l7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)g8.fromBufferAttribute(this,Z),g8.applyMatrix3(J),this.setXYZ(Z,g8.x,g8.y,g8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)g8.fromBufferAttribute(this,Z),g8.applyMatrix4(J),this.setXYZ(Z,g8.x,g8.y,g8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)g8.fromBufferAttribute(this,Z),g8.applyNormalMatrix(J),this.setXYZ(Z,g8.x,g8.y,g8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)g8.fromBufferAttribute(this,Z),g8.transformDirection(J),this.setXYZ(Z,g8.x,g8.y,g8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=f5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=z8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=f5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=f5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=f5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=f5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array),W=z8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class hZ extends S8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class bZ extends S8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class Z8 extends S8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var e4=0,C5=new O8,GZ=new I8,U9=new A,N5=new D6,b9=new D6,i8=new A;class M8 extends c6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e4++}),this.uuid=d5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((a$(J))?bZ:hZ)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new Y8().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return C5.makeRotationFromQuaternion(J),this.applyMatrix4(C5),this}rotateX(J){return C5.makeRotationX(J),this.applyMatrix4(C5),this}rotateY(J){return C5.makeRotationY(J),this.applyMatrix4(C5),this}rotateZ(J){return C5.makeRotationZ(J),this.applyMatrix4(C5),this}translate(J,Z,Q){return C5.makeTranslation(J,Z,Q),this.applyMatrix4(C5),this}scale(J,Z,Q){return C5.makeScale(J,Z,Q),this.applyMatrix4(C5),this}lookAt(J){return GZ.lookAt(J),GZ.updateMatrix(),this.applyMatrix4(GZ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(U9).negate(),this.translate(U9.x,U9.y,U9.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new Z8(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new D6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(N5.setFromBufferAttribute(W),this.morphTargetsRelative)i8.addVectors(this.boundingBox.min,N5.min),this.boundingBox.expandByPoint(i8),i8.addVectors(this.boundingBox.max,N5.max),this.boundingBox.expandByPoint(i8);else this.boundingBox.expandByPoint(N5.min),this.boundingBox.expandByPoint(N5.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new N6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(J){let Q=this.boundingSphere.center;if(N5.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W];if(b9.setFromBufferAttribute(X),this.morphTargetsRelative)i8.addVectors(N5.min,b9.min),N5.expandByPoint(i8),i8.addVectors(N5.max,b9.max),N5.expandByPoint(i8);else N5.expandByPoint(b9.min),N5.expandByPoint(b9.max)}N5.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)i8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(i8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let X=Z[W],K=this.morphTargetsRelative;for(let H=0,U=X.count;H<U;H++){if(i8.fromBufferAttribute(X,H),K)U9.fromBufferAttribute(J,H),i8.add(U9);$=Math.max($,Q.distanceToSquared(i8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new S8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),X=[],K=[];for(let P=0;P<Q.count;P++)X[P]=new A,K[P]=new A;let H=new A,U=new A,q=new A,G=new $0,V=new $0,D=new $0,O=new A,R=new A;function N(P,v,M){H.fromBufferAttribute(Q,P),U.fromBufferAttribute(Q,v),q.fromBufferAttribute(Q,M),G.fromBufferAttribute(W,P),V.fromBufferAttribute(W,v),D.fromBufferAttribute(W,M),U.sub(H),q.sub(H),V.sub(G),D.sub(G);let z=1/(V.x*D.y-D.x*V.y);if(!isFinite(z))return;O.copy(U).multiplyScalar(D.y).addScaledVector(q,-V.y).multiplyScalar(z),R.copy(q).multiplyScalar(V.x).addScaledVector(U,-D.x).multiplyScalar(z),X[P].add(O),X[v].add(O),X[M].add(O),K[P].add(R),K[v].add(R),K[M].add(R)}let F=this.groups;if(F.length===0)F=[{start:0,count:J.count}];for(let P=0,v=F.length;P<v;++P){let M=F[P],z=M.start,T=M.count;for(let f=z,h=z+T;f<h;f+=3)N(J.getX(f+0),J.getX(f+1),J.getX(f+2))}let C=new A,E=new A,B=new A,S=new A;function _(P){B.fromBufferAttribute($,P),S.copy(B);let v=X[P];C.copy(v),C.sub(B.multiplyScalar(B.dot(v))).normalize(),E.crossVectors(S,v);let z=E.dot(K[P])<0?-1:1;Y.setXYZW(P,C.x,C.y,C.z,z)}for(let P=0,v=F.length;P<v;++P){let M=F[P],z=M.start,T=M.count;for(let f=z,h=z+T;f<h;f+=3)_(J.getX(f+0)),_(J.getX(f+1)),_(J.getX(f+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new S8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let G=0,V=Q.count;G<V;G++)Q.setXYZ(G,0,0,0);let $=new A,W=new A,Y=new A,X=new A,K=new A,H=new A,U=new A,q=new A;if(J)for(let G=0,V=J.count;G<V;G+=3){let D=J.getX(G+0),O=J.getX(G+1),R=J.getX(G+2);$.fromBufferAttribute(Z,D),W.fromBufferAttribute(Z,O),Y.fromBufferAttribute(Z,R),U.subVectors(Y,W),q.subVectors($,W),U.cross(q),X.fromBufferAttribute(Q,D),K.fromBufferAttribute(Q,O),H.fromBufferAttribute(Q,R),X.add(U),K.add(U),H.add(U),Q.setXYZ(D,X.x,X.y,X.z),Q.setXYZ(O,K.x,K.y,K.z),Q.setXYZ(R,H.x,H.y,H.z)}else for(let G=0,V=Z.count;G<V;G+=3)$.fromBufferAttribute(Z,G+0),W.fromBufferAttribute(Z,G+1),Y.fromBufferAttribute(Z,G+2),U.subVectors(Y,W),q.subVectors($,W),U.cross(q),Q.setXYZ(G+0,U.x,U.y,U.z),Q.setXYZ(G+1,U.x,U.y,U.z),Q.setXYZ(G+2,U.x,U.y,U.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)i8.fromBufferAttribute(J,Z),i8.normalize(),J.setXYZ(Z,i8.x,i8.y,i8.z)}toNonIndexed(){function J(X,K){let{array:H,itemSize:U,normalized:q}=X,G=new H.constructor(K.length*U),V=0,D=0;for(let O=0,R=K.length;O<R;O++){if(X.isInterleavedBufferAttribute)V=K[O]*X.data.stride+X.offset;else V=K[O]*U;for(let N=0;N<U;N++)G[D++]=H[V++]}return new S8(G,U,q)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new M8,Q=this.index.array,$=this.attributes;for(let X in $){let K=$[X],H=J(K,Q);Z.setAttribute(X,H)}let W=this.morphAttributes;for(let X in W){let K=[],H=W[X];for(let U=0,q=H.length;U<q;U++){let G=H[U],V=J(G,Q);K.push(V)}Z.morphAttributes[X]=K}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let X=0,K=Y.length;X<K;X++){let H=Y[X];Z.addGroup(H.start,H.count,H.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let H in K)if(K[H]!==void 0)J[H]=K[H];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let K in Q){let H=Q[K];J.data.attributes[K]=H.toJSON(J.data)}let $={},W=!1;for(let K in this.morphAttributes){let H=this.morphAttributes[K],U=[];for(let q=0,G=H.length;q<G;q++){let V=H[q];U.push(V.toJSON(J.data))}if(U.length>0)$[K]=U,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let X=this.boundingSphere;if(X!==null)J.data.boundingSphere={center:X.center.toArray(),radius:X.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let H in $){let U=$[H];this.setAttribute(H,U.clone(Z))}let W=J.morphAttributes;for(let H in W){let U=[],q=W[H];for(let G=0,V=q.length;G<V;G++)U.push(q[G].clone(Z));this.morphAttributes[H]=U}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,U=Y.length;H<U;H++){let q=Y[H];this.addGroup(q.start,q.count,q.materialIndex)}let X=J.boundingBox;if(X!==null)this.boundingBox=X.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var sQ=new O8,b6=new X7,d7=new N6,iQ=new A,c7=new A,n7=new A,s7=new A,FZ=new A,i7=new A,oQ=new A,o7=new A;class s extends I8{constructor(J=new M8,Z=new U8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let X=this.morphTargetInfluences;if(W&&X){i7.set(0,0,0);for(let K=0,H=W.length;K<H;K++){let U=X[K],q=W[K];if(U===0)continue;if(FZ.fromBufferAttribute(q,J),Y)i7.addScaledVector(FZ,U);else i7.addScaledVector(FZ.sub(Z),U)}Z.add(i7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(d7.copy(Q.boundingSphere),d7.applyMatrix4(W),b6.copy(J.ray).recast(J.near),d7.containsPoint(b6.origin)===!1){if(b6.intersectSphere(d7,iQ)===null)return;if(b6.origin.distanceToSquared(iQ)>(J.far-J.near)**2)return}if(sQ.copy(W).invert(),b6.copy(J.ray).applyMatrix4(sQ),Q.boundingBox!==null){if(b6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,b6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,X=W.index,K=W.attributes.position,H=W.attributes.uv,U=W.attributes.uv1,q=W.attributes.normal,G=W.groups,V=W.drawRange;if(X!==null)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],N=Y[R.materialIndex],F=Math.max(R.start,V.start),C=Math.min(X.count,Math.min(R.start+R.count,V.start+V.count));for(let E=F,B=C;E<B;E+=3){let S=X.getX(E),_=X.getX(E+1),P=X.getX(E+2);if($=a7(this,N,J,Q,H,U,q,S,_,P),$)$.faceIndex=Math.floor(E/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(X.count,V.start+V.count);for(let R=D,N=O;R<N;R+=3){let F=X.getX(R),C=X.getX(R+1),E=X.getX(R+2);if($=a7(this,Y,J,Q,H,U,q,F,C,E),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(K!==void 0)if(Array.isArray(Y))for(let D=0,O=G.length;D<O;D++){let R=G[D],N=Y[R.materialIndex],F=Math.max(R.start,V.start),C=Math.min(K.count,Math.min(R.start+R.count,V.start+V.count));for(let E=F,B=C;E<B;E+=3){let S=E,_=E+1,P=E+2;if($=a7(this,N,J,Q,H,U,q,S,_,P),$)$.faceIndex=Math.floor(E/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let D=Math.max(0,V.start),O=Math.min(K.count,V.start+V.count);for(let R=D,N=O;R<N;R+=3){let F=R,C=R+1,E=R+2;if($=a7(this,Y,J,Q,H,U,q,F,C,E),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function J1(J,Z,Q,$,W,Y,X,K){let H;if(Z.side===1)H=$.intersectTriangle(X,Y,W,!0,K);else H=$.intersectTriangle(W,Y,X,Z.side===0,K);if(H===null)return null;o7.copy(K),o7.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(o7);if(U<Q.near||U>Q.far)return null;return{distance:U,point:o7.clone(),object:J}}function a7(J,Z,Q,$,W,Y,X,K,H,U){J.getVertexPosition(K,c7),J.getVertexPosition(H,n7),J.getVertexPosition(U,s7);let q=J1(J,Z,Q,$,c7,n7,s7,oQ);if(q){let G=new A;if(P5.getBarycoord(oQ,c7,n7,s7,G),W)q.uv=P5.getInterpolatedAttribute(W,K,H,U,G,new $0);if(Y)q.uv1=P5.getInterpolatedAttribute(Y,K,H,U,G,new $0);if(X){if(q.normal=P5.getInterpolatedAttribute(X,K,H,U,G,new A),q.normal.dot($.direction)>0)q.normal.multiplyScalar(-1)}let V={a:K,b:H,c:U,normal:new A,materialIndex:0};P5.getNormal(c7,n7,s7,V.normal),q.face=V,q.barycoord=G}return q}class C8 extends M8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let X=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let K=[],H=[],U=[],q=[],G=0,V=0;D("z","y","x",-1,-1,Q,Z,J,Y,W,0),D("z","y","x",1,-1,Q,Z,-J,Y,W,1),D("x","z","y",1,1,J,Q,Z,$,Y,2),D("x","z","y",1,-1,J,Q,-Z,$,Y,3),D("x","y","z",1,-1,J,Z,Q,$,W,4),D("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(K),this.setAttribute("position",new Z8(H,3)),this.setAttribute("normal",new Z8(U,3)),this.setAttribute("uv",new Z8(q,2));function D(O,R,N,F,C,E,B,S,_,P,v){let M=E/_,z=B/P,T=E/2,f=B/2,h=S/2,l=_+1,c=P+1,r=0,V0=0,o=new A;for(let q0=0;q0<c;q0++){let L0=q0*z-f;for(let n0=0;n0<l;n0++){let o0=n0*M-T;o[O]=o0*F,o[R]=L0*C,o[N]=h,H.push(o.x,o.y,o.z),o[O]=0,o[R]=0,o[N]=S>0?1:-1,U.push(o.x,o.y,o.z),q.push(n0/_),q.push(1-q0/P),r+=1}}for(let q0=0;q0<P;q0++)for(let L0=0;L0<_;L0++){let n0=G+L0+l*q0,o0=G+L0+l*(q0+1),K0=G+(L0+1)+l*(q0+1),M0=G+(L0+1)+l*q0;K.push(n0,o0,M0),K.push(o0,K0,M0),V0+=6}X.addGroup(V,V0,v),V+=V0,G+=r}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function _9(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function q5(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=_9(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function Z1(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function ZW(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return N8.workingColorSpace}var E6={clone:_9,merge:q5},Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class h8 extends J6{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=_9(J.uniforms),this.uniformsGroups=Z1(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class pZ extends I8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new O8,this.projectionMatrix=new O8,this.projectionMatrixInverse=new O8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var V6=new A,aQ=new $0,rQ=new $0;class H5 extends pZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=e9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(i9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return e9*2*Math.atan(Math.tan(i9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){V6.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(V6.x,V6.y).multiplyScalar(-J/V6.z),V6.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(V6.x,V6.y).multiplyScalar(-J/V6.z)}getViewSize(J,Z){return this.getViewBounds(J,aQ,rQ),Z.subVectors(rQ,aQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(i9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:H}=Y;W+=Y.offsetX*$/K,Z-=Y.offsetY*Q/H,$*=Y.width/K,Q*=Y.height/H}let X=this.filmOffset;if(X!==0)W+=J*X/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var V9=-90,G9=1;class QW extends I8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new H5(V9,G9,J,Z);$.layers=this.layers,this.add($);let W=new H5(V9,G9,J,Z);W.layers=this.layers,this.add(W);let Y=new H5(V9,G9,J,Z);Y.layers=this.layers,this.add(Y);let X=new H5(V9,G9,J,Z);X.layers=this.layers,this.add(X);let K=new H5(V9,G9,J,Z);K.layers=this.layers,this.add(K);let H=new H5(V9,G9,J,Z);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,X,K]=Z;for(let H of Z)this.remove(H);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),X.up.set(0,1,0),X.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),X.up.set(0,-1,0),X.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Z)this.add(H),H.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,X,K,H,U]=this.children,q=J.getRenderTarget(),G=J.getActiveCubeFace(),V=J.getActiveMipmapLevel(),D=J.xr.enabled;J.xr.enabled=!1;let O=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,X),J.setRenderTarget(Q,3,$),J.render(Z,K),J.setRenderTarget(Q,4,$),J.render(Z,H),Q.texture.generateMipmaps=O,J.setRenderTarget(Q,5,$),J.render(Z,U),J.setRenderTarget(q,G,V),J.xr.enabled=D,Q.texture.needsPMREMUpdate=!0}}class gZ extends Q5{constructor(J,Z,Q,$,W,Y,X,K,H,U){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,X,K,H,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class $W extends $5{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new gZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new C8(5,5,5),W=new h8({name:"CubemapFromEquirect",uniforms:_9(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new s($,W),X=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new QW(1,10,this).update(J,Y),Z.minFilter=X,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var DZ=new A,W1=new A,Y1=new Y8;class m5{constructor(J=new A(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=DZ.subVectors(Q,Z).cross(W1.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(DZ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||Y1.getNormalMatrix(J),$=this.coplanarPoint(DZ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var p6=new N6,r7=new A;class AJ{constructor(J=new m5,Z=new m5,Q=new m5,$=new m5,W=new m5,Y=new m5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let X=this.planes;return X[0].copy(J),X[1].copy(Z),X[2].copy(Q),X[3].copy($),X[4].copy(W),X[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],X=$[2],K=$[3],H=$[4],U=$[5],q=$[6],G=$[7],V=$[8],D=$[9],O=$[10],R=$[11],N=$[12],F=$[13],C=$[14],E=$[15];if(Q[0].setComponents(K-W,G-H,R-V,E-N).normalize(),Q[1].setComponents(K+W,G+H,R+V,E+N).normalize(),Q[2].setComponents(K+Y,G+U,R+D,E+F).normalize(),Q[3].setComponents(K-Y,G-U,R-D,E-F).normalize(),Q[4].setComponents(K-X,G-q,R-O,E-C).normalize(),Z===2000)Q[5].setComponents(K+X,G+q,R+O,E+C).normalize();else if(Z===2001)Q[5].setComponents(X,q,O,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();p6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();p6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(p6)}intersectsSprite(J){return p6.center.set(0,0,0),p6.radius=0.7071067811865476,p6.applyMatrix4(J.matrixWorld),this.intersectsSphere(p6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(r7.x=$.normal.x>0?J.max.x:J.min.x,r7.y=$.normal.y>0?J.max.y:J.min.y,r7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(r7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function WW(){let J=null,Z=!1,Q=null,$=null;function W(Y,X){Q(Y,X),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function X1(J){let Z=new WeakMap;function Q(K,H){let{array:U,usage:q}=K,G=U.byteLength,V=J.createBuffer();J.bindBuffer(H,V),J.bufferData(H,U,q),K.onUploadCallback();let D;if(U instanceof Float32Array)D=J.FLOAT;else if(U instanceof Uint16Array)if(K.isFloat16BufferAttribute)D=J.HALF_FLOAT;else D=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)D=J.SHORT;else if(U instanceof Uint32Array)D=J.UNSIGNED_INT;else if(U instanceof Int32Array)D=J.INT;else if(U instanceof Int8Array)D=J.BYTE;else if(U instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:V,type:D,bytesPerElement:U.BYTES_PER_ELEMENT,version:K.version,size:G}}function $(K,H,U){let{array:q,updateRanges:G}=H;if(J.bindBuffer(U,K),G.length===0)J.bufferSubData(U,0,q);else{G.sort((D,O)=>D.start-O.start);let V=0;for(let D=1;D<G.length;D++){let O=G[V],R=G[D];if(R.start<=O.start+O.count+1)O.count=Math.max(O.count,R.start+R.count-O.start);else++V,G[V]=R}G.length=V+1;for(let D=0,O=G.length;D<O;D++){let R=G[D];J.bufferSubData(U,R.start*q.BYTES_PER_ELEMENT,q,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function W(K){if(K.isInterleavedBufferAttribute)K=K.data;return Z.get(K)}function Y(K){if(K.isInterleavedBufferAttribute)K=K.data;let H=Z.get(K);if(H)J.deleteBuffer(H.buffer),Z.delete(K)}function X(K,H){if(K.isInterleavedBufferAttribute)K=K.data;if(K.isGLBufferAttribute){let q=Z.get(K);if(!q||q.version<K.version)Z.set(K,{buffer:K.buffer,type:K.type,bytesPerElement:K.elementSize,version:K.version});return}let U=Z.get(K);if(U===void 0)Z.set(K,Q(K,H));else if(U.version<K.version){if(U.size!==K.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(U.buffer,K,H),U.version=K.version}}return{get:W,remove:Y,update:X}}class E5 extends M8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,X=Math.floor(Q),K=Math.floor($),H=X+1,U=K+1,q=J/X,G=Z/K,V=[],D=[],O=[],R=[];for(let N=0;N<U;N++){let F=N*G-Y;for(let C=0;C<H;C++){let E=C*q-W;D.push(E,-F,0),O.push(0,0,1),R.push(C/X),R.push(1-N/K)}}for(let N=0;N<K;N++)for(let F=0;F<X;F++){let C=F+H*N,E=F+H*(N+1),B=F+1+H*(N+1),S=F+1+H*N;V.push(C,E,S),V.push(E,B,S)}this.setIndex(V),this.setAttribute("position",new Z8(D,3)),this.setAttribute("normal",new Z8(O,3)),this.setAttribute("uv",new Z8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new E5(J.width,J.height,J.widthSegments,J.heightSegments)}}var K1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,B1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T1=`#define PI 3.141592653589793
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
} // validated`,S1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",b1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,JY=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZY=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QY=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$Y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WY=`PhysicalMaterial material;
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
#endif`,YY=`struct PhysicalMaterial {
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
}`,XY=`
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
#endif`,KY=`#if defined( RE_IndirectDiffuse )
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
#endif`,qY=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HY=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UY=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VY=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GY=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FY=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DY=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NY=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EY=`#if defined( USE_POINTS_UV )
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
#endif`,OY=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RY=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MY=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zY=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BY=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_Y=`#ifdef USE_MORPHTARGETS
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
#endif`,LY=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CY=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PY=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,AY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wY=`#ifdef USE_NORMALMAP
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
#endif`,TY=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cY=`float getShadowMask() {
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
}`,nY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sY=`#ifdef USE_SKINNING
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
#endif`,iY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oY=`#ifdef USE_SKINNING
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
#endif`,aY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,JX=`#ifdef USE_TRANSMISSION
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
#endif`,ZX=`#ifdef USE_TRANSMISSION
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
#endif`,QX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$X=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WX=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YX=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KX=`uniform sampler2D t2D;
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
}`,qX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HX=`#ifdef ENVMAP_TYPE_CUBE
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
}`,UX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GX=`#include <common>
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
}`,FX=`#if DEPTH_PACKING == 3200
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
}`,DX=`#define DISTANCE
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
}`,NX=`#define DISTANCE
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
}`,EX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RX=`uniform float scale;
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
}`,MX=`uniform vec3 diffuse;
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
}`,zX=`#include <common>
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
}`,BX=`uniform vec3 diffuse;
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
}`,_X=`#define LAMBERT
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
}`,LX=`#define LAMBERT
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
}`,CX=`#define MATCAP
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
}`,PX=`#define MATCAP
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
}`,AX=`#define NORMAL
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
}`,IX=`#define NORMAL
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
}`,kX=`#define PHONG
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
}`,wX=`#define PHONG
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
}`,TX=`#define STANDARD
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
}`,SX=`#define STANDARD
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
}`,vX=`#define TOON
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
}`,jX=`#define TOON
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
}`,xX=`uniform float size;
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
}`,yX=`uniform vec3 diffuse;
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
}`,fX=`#include <common>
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
}`,hX=`uniform vec3 color;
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
}`,bX=`uniform float rotation;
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
}`,pX=`uniform vec3 diffuse;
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
}`,H8={alphahash_fragment:K1,alphahash_pars_fragment:q1,alphamap_fragment:H1,alphamap_pars_fragment:U1,alphatest_fragment:V1,alphatest_pars_fragment:G1,aomap_fragment:F1,aomap_pars_fragment:D1,batching_pars_vertex:N1,batching_vertex:E1,begin_vertex:O1,beginnormal_vertex:R1,bsdfs:M1,iridescence_fragment:z1,bumpmap_pars_fragment:B1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:P1,color_fragment:A1,color_pars_fragment:I1,color_pars_vertex:k1,color_vertex:w1,common:T1,cube_uv_reflection_fragment:S1,defaultnormal_vertex:v1,displacementmap_pars_vertex:j1,displacementmap_vertex:x1,emissivemap_fragment:y1,emissivemap_pars_fragment:f1,colorspace_fragment:h1,colorspace_pars_fragment:b1,envmap_fragment:p1,envmap_common_pars_fragment:g1,envmap_pars_fragment:u1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:e1,envmap_vertex:l1,fog_vertex:d1,fog_pars_vertex:c1,fog_fragment:n1,fog_pars_fragment:s1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:r1,lights_pars_begin:t1,lights_toon_fragment:JY,lights_toon_pars_fragment:ZY,lights_phong_fragment:QY,lights_phong_pars_fragment:$Y,lights_physical_fragment:WY,lights_physical_pars_fragment:YY,lights_fragment_begin:XY,lights_fragment_maps:KY,lights_fragment_end:qY,logdepthbuf_fragment:HY,logdepthbuf_pars_fragment:UY,logdepthbuf_pars_vertex:VY,logdepthbuf_vertex:GY,map_fragment:FY,map_pars_fragment:DY,map_particle_fragment:NY,map_particle_pars_fragment:EY,metalnessmap_fragment:OY,metalnessmap_pars_fragment:RY,morphinstance_vertex:MY,morphcolor_vertex:zY,morphnormal_vertex:BY,morphtarget_pars_vertex:_Y,morphtarget_vertex:LY,normal_fragment_begin:CY,normal_fragment_maps:PY,normal_pars_fragment:AY,normal_pars_vertex:IY,normal_vertex:kY,normalmap_pars_fragment:wY,clearcoat_normal_fragment_begin:TY,clearcoat_normal_fragment_maps:SY,clearcoat_pars_fragment:vY,iridescence_pars_fragment:jY,opaque_fragment:xY,packing:yY,premultiplied_alpha_fragment:fY,project_vertex:hY,dithering_fragment:bY,dithering_pars_fragment:pY,roughnessmap_fragment:gY,roughnessmap_pars_fragment:uY,shadowmap_pars_fragment:mY,shadowmap_pars_vertex:lY,shadowmap_vertex:dY,shadowmask_pars_fragment:cY,skinbase_vertex:nY,skinning_pars_vertex:sY,skinning_vertex:iY,skinnormal_vertex:oY,specularmap_fragment:aY,specularmap_pars_fragment:rY,tonemapping_fragment:tY,tonemapping_pars_fragment:eY,transmission_fragment:JX,transmission_pars_fragment:ZX,uv_pars_fragment:QX,uv_pars_vertex:$X,uv_vertex:WX,worldpos_vertex:YX,background_vert:XX,background_frag:KX,backgroundCube_vert:qX,backgroundCube_frag:HX,cube_vert:UX,cube_frag:VX,depth_vert:GX,depth_frag:FX,distanceRGBA_vert:DX,distanceRGBA_frag:NX,equirect_vert:EX,equirect_frag:OX,linedashed_vert:RX,linedashed_frag:MX,meshbasic_vert:zX,meshbasic_frag:BX,meshlambert_vert:_X,meshlambert_frag:LX,meshmatcap_vert:CX,meshmatcap_frag:PX,meshnormal_vert:AX,meshnormal_frag:IX,meshphong_vert:kX,meshphong_frag:wX,meshphysical_vert:TX,meshphysical_frag:SX,meshtoon_vert:vX,meshtoon_frag:jX,points_vert:xX,points_frag:yX,shadow_vert:fX,shadow_frag:hX,sprite_vert:bX,sprite_frag:pX},T0={common:{diffuse:{value:new X0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y8}},envmap:{envMap:{value:null},envMapRotation:{value:new Y8},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y8}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y8}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y8},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y8},normalScale:{value:new $0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y8},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y8}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y8}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y8}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new X0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new X0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0},uvTransform:{value:new Y8}},sprite:{diffuse:{value:new X0(16777215)},opacity:{value:1},center:{value:new $0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y8},alphaMap:{value:null},alphaMapTransform:{value:new Y8},alphaTest:{value:0}}},l5={basic:{uniforms:q5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.fog]),vertexShader:H8.meshbasic_vert,fragmentShader:H8.meshbasic_frag},lambert:{uniforms:q5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,T0.lights,{emissive:{value:new X0(0)}}]),vertexShader:H8.meshlambert_vert,fragmentShader:H8.meshlambert_frag},phong:{uniforms:q5([T0.common,T0.specularmap,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,T0.lights,{emissive:{value:new X0(0)},specular:{value:new X0(1118481)},shininess:{value:30}}]),vertexShader:H8.meshphong_vert,fragmentShader:H8.meshphong_frag},standard:{uniforms:q5([T0.common,T0.envmap,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.roughnessmap,T0.metalnessmap,T0.fog,T0.lights,{emissive:{value:new X0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag},toon:{uniforms:q5([T0.common,T0.aomap,T0.lightmap,T0.emissivemap,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.gradientmap,T0.fog,T0.lights,{emissive:{value:new X0(0)}}]),vertexShader:H8.meshtoon_vert,fragmentShader:H8.meshtoon_frag},matcap:{uniforms:q5([T0.common,T0.bumpmap,T0.normalmap,T0.displacementmap,T0.fog,{matcap:{value:null}}]),vertexShader:H8.meshmatcap_vert,fragmentShader:H8.meshmatcap_frag},points:{uniforms:q5([T0.points,T0.fog]),vertexShader:H8.points_vert,fragmentShader:H8.points_frag},dashed:{uniforms:q5([T0.common,T0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:H8.linedashed_vert,fragmentShader:H8.linedashed_frag},depth:{uniforms:q5([T0.common,T0.displacementmap]),vertexShader:H8.depth_vert,fragmentShader:H8.depth_frag},normal:{uniforms:q5([T0.common,T0.bumpmap,T0.normalmap,T0.displacementmap,{opacity:{value:1}}]),vertexShader:H8.meshnormal_vert,fragmentShader:H8.meshnormal_frag},sprite:{uniforms:q5([T0.sprite,T0.fog]),vertexShader:H8.sprite_vert,fragmentShader:H8.sprite_frag},background:{uniforms:{uvTransform:{value:new Y8},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:H8.background_vert,fragmentShader:H8.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y8}},vertexShader:H8.backgroundCube_vert,fragmentShader:H8.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:H8.cube_vert,fragmentShader:H8.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:H8.equirect_vert,fragmentShader:H8.equirect_frag},distanceRGBA:{uniforms:q5([T0.common,T0.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:H8.distanceRGBA_vert,fragmentShader:H8.distanceRGBA_frag},shadow:{uniforms:q5([T0.lights,T0.fog,{color:{value:new X0(0)},opacity:{value:1}}]),vertexShader:H8.shadow_vert,fragmentShader:H8.shadow_frag}};l5.physical={uniforms:q5([l5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y8},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y8},clearcoatNormalScale:{value:new $0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y8},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y8},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y8},sheen:{value:0},sheenColor:{value:new X0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y8},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y8},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y8},transmissionSamplerSize:{value:new $0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y8},attenuationDistance:{value:0},attenuationColor:{value:new X0(0)},specularColor:{value:new X0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y8},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y8},anisotropyVector:{value:new $0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y8}}]),vertexShader:H8.meshphysical_vert,fragmentShader:H8.meshphysical_frag};var t7={r:0,b:0,g:0},g6=new c5,gX=new O8;function uX(J,Z,Q,$,W,Y,X){let K=new X0(0),H=Y===!0?0:1,U,q,G=null,V=0,D=null;function O(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture)E=(C.backgroundBlurriness>0?Q:Z).get(E);return E}function R(C){let E=!1,B=O(C);if(B===null)F(K,H);else if(B&&B.isColor)F(B,1),E=!0;let S=J.xr.getEnvironmentBlendMode();if(S==="additive")$.buffers.color.setClear(0,0,0,1,X);else if(S==="alpha-blend")$.buffers.color.setClear(0,0,0,0,X);if(J.autoClear||E)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function N(C,E){let B=O(E);if(B&&(B.isCubeTexture||B.mapping===306)){if(q===void 0)q=new s(new C8(1,1,1),new h8({name:"BackgroundCubeMaterial",uniforms:_9(l5.backgroundCube.uniforms),vertexShader:l5.backgroundCube.vertexShader,fragmentShader:l5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(S,_,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(q);if(g6.copy(E.backgroundRotation),g6.x*=-1,g6.y*=-1,g6.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1)g6.y*=-1,g6.z*=-1;if(q.material.uniforms.envMap.value=B,q.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,q.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,q.material.uniforms.backgroundRotation.value.setFromMatrix4(gX.makeRotationFromEuler(g6)),q.material.toneMapped=N8.getTransfer(B.colorSpace)!=="srgb",G!==B||V!==B.version||D!==J.toneMapping)q.material.needsUpdate=!0,G=B,V=B.version,D=J.toneMapping;q.layers.enableAll(),C.unshift(q,q.geometry,q.material,0,0,null)}else if(B&&B.isTexture){if(U===void 0)U=new s(new E5(2,2),new h8({name:"BackgroundMaterial",uniforms:_9(l5.background.uniforms),vertexShader:l5.background.vertexShader,fragmentShader:l5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),U.geometry.deleteAttribute("normal"),Object.defineProperty(U.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(U);if(U.material.uniforms.t2D.value=B,U.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,U.material.toneMapped=N8.getTransfer(B.colorSpace)!=="srgb",B.matrixAutoUpdate===!0)B.updateMatrix();if(U.material.uniforms.uvTransform.value.copy(B.matrix),G!==B||V!==B.version||D!==J.toneMapping)U.material.needsUpdate=!0,G=B,V=B.version,D=J.toneMapping;U.layers.enableAll(),C.unshift(U,U.geometry,U.material,0,0,null)}}function F(C,E){C.getRGB(t7,ZW(J)),$.buffers.color.setClear(t7.r,t7.g,t7.b,E,X)}return{getClearColor:function(){return K},setClearColor:function(C,E=1){K.set(C),H=E,F(K,H)},getClearAlpha:function(){return H},setClearAlpha:function(C){H=C,F(K,H)},render:R,addToRenderList:N}}function mX(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=V(null),Y=W,X=!1;function K(z,T,f,h,l){let c=!1,r=G(h,f,T);if(Y!==r)Y=r,U(Y.object);if(c=D(z,h,f,l),c)O(z,h,f,l);if(l!==null)Z.update(l,J.ELEMENT_ARRAY_BUFFER);if(c||X){if(X=!1,B(z,T,f,h),l!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(l).buffer)}}function H(){return J.createVertexArray()}function U(z){return J.bindVertexArray(z)}function q(z){return J.deleteVertexArray(z)}function G(z,T,f){let h=f.wireframe===!0,l=$[z.id];if(l===void 0)l={},$[z.id]=l;let c=l[T.id];if(c===void 0)c={},l[T.id]=c;let r=c[h];if(r===void 0)r=V(H()),c[h]=r;return r}function V(z){let T=[],f=[],h=[];for(let l=0;l<Q;l++)T[l]=0,f[l]=0,h[l]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:f,attributeDivisors:h,object:z,attributes:{},index:null}}function D(z,T,f,h){let l=Y.attributes,c=T.attributes,r=0,V0=f.getAttributes();for(let o in V0)if(V0[o].location>=0){let L0=l[o],n0=c[o];if(n0===void 0){if(o==="instanceMatrix"&&z.instanceMatrix)n0=z.instanceMatrix;if(o==="instanceColor"&&z.instanceColor)n0=z.instanceColor}if(L0===void 0)return!0;if(L0.attribute!==n0)return!0;if(n0&&L0.data!==n0.data)return!0;r++}if(Y.attributesNum!==r)return!0;if(Y.index!==h)return!0;return!1}function O(z,T,f,h){let l={},c=T.attributes,r=0,V0=f.getAttributes();for(let o in V0)if(V0[o].location>=0){let L0=c[o];if(L0===void 0){if(o==="instanceMatrix"&&z.instanceMatrix)L0=z.instanceMatrix;if(o==="instanceColor"&&z.instanceColor)L0=z.instanceColor}let n0={};if(n0.attribute=L0,L0&&L0.data)n0.data=L0.data;l[o]=n0,r++}Y.attributes=l,Y.attributesNum=r,Y.index=h}function R(){let z=Y.newAttributes;for(let T=0,f=z.length;T<f;T++)z[T]=0}function N(z){F(z,0)}function F(z,T){let{newAttributes:f,enabledAttributes:h,attributeDivisors:l}=Y;if(f[z]=1,h[z]===0)J.enableVertexAttribArray(z),h[z]=1;if(l[z]!==T)J.vertexAttribDivisor(z,T),l[z]=T}function C(){let{newAttributes:z,enabledAttributes:T}=Y;for(let f=0,h=T.length;f<h;f++)if(T[f]!==z[f])J.disableVertexAttribArray(f),T[f]=0}function E(z,T,f,h,l,c,r){if(r===!0)J.vertexAttribIPointer(z,T,f,l,c);else J.vertexAttribPointer(z,T,f,h,l,c)}function B(z,T,f,h){R();let l=h.attributes,c=f.getAttributes(),r=T.defaultAttributeValues;for(let V0 in c){let o=c[V0];if(o.location>=0){let q0=l[V0];if(q0===void 0){if(V0==="instanceMatrix"&&z.instanceMatrix)q0=z.instanceMatrix;if(V0==="instanceColor"&&z.instanceColor)q0=z.instanceColor}if(q0!==void 0){let{normalized:L0,itemSize:n0}=q0,o0=Z.get(q0);if(o0===void 0)continue;let{buffer:K0,type:M0,bytesPerElement:c0}=o0,h0=M0===J.INT||M0===J.UNSIGNED_INT||q0.gpuType===1013;if(q0.isInterleavedBufferAttribute){let A0=q0.data,i0=A0.stride,W8=q0.offset;if(A0.isInstancedInterleavedBuffer){for(let a0=0;a0<o.locationSize;a0++)F(o.location+a0,A0.meshPerAttribute);if(z.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=A0.meshPerAttribute*A0.count}else for(let a0=0;a0<o.locationSize;a0++)N(o.location+a0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let a0=0;a0<o.locationSize;a0++)E(o.location+a0,n0/o.locationSize,M0,L0,i0*c0,(W8+n0/o.locationSize*a0)*c0,h0)}else{if(q0.isInstancedBufferAttribute){for(let A0=0;A0<o.locationSize;A0++)F(o.location+A0,q0.meshPerAttribute);if(z.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=q0.meshPerAttribute*q0.count}else for(let A0=0;A0<o.locationSize;A0++)N(o.location+A0);J.bindBuffer(J.ARRAY_BUFFER,K0);for(let A0=0;A0<o.locationSize;A0++)E(o.location+A0,n0/o.locationSize,M0,L0,n0*c0,n0/o.locationSize*A0*c0,h0)}}else if(r!==void 0){let L0=r[V0];if(L0!==void 0)switch(L0.length){case 2:J.vertexAttrib2fv(o.location,L0);break;case 3:J.vertexAttrib3fv(o.location,L0);break;case 4:J.vertexAttrib4fv(o.location,L0);break;default:J.vertexAttrib1fv(o.location,L0)}}}}C()}function S(){v();for(let z in $){let T=$[z];for(let f in T){let h=T[f];for(let l in h)q(h[l].object),delete h[l];delete T[f]}delete $[z]}}function _(z){if($[z.id]===void 0)return;let T=$[z.id];for(let f in T){let h=T[f];for(let l in h)q(h[l].object),delete h[l];delete T[f]}delete $[z.id]}function P(z){for(let T in $){let f=$[T];if(f[z.id]===void 0)continue;let h=f[z.id];for(let l in h)q(h[l].object),delete h[l];delete f[z.id]}}function v(){if(M(),X=!0,Y===W)return;Y=W,U(Y.object)}function M(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:K,reset:v,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:N,disableUnusedAttributes:C}}function lX(J,Z,Q){let $;function W(U){$=U}function Y(U,q){J.drawArrays($,U,q),Q.update(q,$,1)}function X(U,q,G){if(G===0)return;J.drawArraysInstanced($,U,q,G),Q.update(q,$,G)}function K(U,q,G){if(G===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,U,0,q,0,G);let D=0;for(let O=0;O<G;O++)D+=q[O];Q.update(D,$,1)}function H(U,q,G,V){if(G===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let O=0;O<U.length;O++)X(U[O],q[O],V[O]);else{D.multiDrawArraysInstancedWEBGL($,U,0,q,0,V,0,G);let O=0;for(let R=0;R<G;R++)O+=q[R]*V[R];Q.update(O,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=X,this.renderMultiDraw=K,this.renderMultiDrawInstances=H}function dX(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let P=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function X(P){if(P!==1023&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function K(P){let v=P===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(P!==1009&&$.convert(P)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==1015&&!v)return!1;return!0}function H(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Q.precision!==void 0?Q.precision:"highp",q=H(U);if(q!==U)console.warn("THREE.WebGLRenderer:",U,"not supported, using",q,"instead."),U=q;let G=Q.logarithmicDepthBuffer===!0,V=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),D=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),O=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),N=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),F=J.getParameter(J.MAX_VERTEX_ATTRIBS),C=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),E=J.getParameter(J.MAX_VARYING_VECTORS),B=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),S=O>0,_=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:X,textureTypeReadable:K,precision:U,logarithmicDepthBuffer:G,reverseDepthBuffer:V,maxTextures:D,maxVertexTextures:O,maxTextureSize:R,maxCubemapSize:N,maxAttributes:F,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:B,vertexTextures:S,maxSamples:_}}function cX(J){let Z=this,Q=null,$=0,W=!1,Y=!1,X=new m5,K=new Y8,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(G,V){let D=G.length!==0||V||$!==0||W;return W=V,$=G.length,D},this.beginShadows=function(){Y=!0,q(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(G,V){Q=q(G,V,0)},this.setState=function(G,V,D){let{clippingPlanes:O,clipIntersection:R,clipShadows:N}=G,F=J.get(G);if(!W||O===null||O.length===0||Y&&!N)if(Y)q(null);else U();else{let C=Y?0:$,E=C*4,B=F.clippingState||null;H.value=B,B=q(O,V,E,D);for(let S=0;S!==E;++S)B[S]=Q[S];F.clippingState=B,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=C}};function U(){if(H.value!==Q)H.value=Q,H.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function q(G,V,D,O){let R=G!==null?G.length:0,N=null;if(R!==0){if(N=H.value,O!==!0||N===null){let F=D+R*4,C=V.matrixWorldInverse;if(K.getNormalMatrix(C),N===null||N.length<F)N=new Float32Array(F);for(let E=0,B=D;E!==R;++E,B+=4)X.copy(G[E]).applyMatrix4(C,K),X.normal.toArray(N,B),N[B+3]=X.constant}H.value=N,H.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,N}}function nX(J){let Z=new WeakMap;function Q(X,K){if(K===303)X.mapping=301;else if(K===304)X.mapping=302;return X}function $(X){if(X&&X.isTexture){let K=X.mapping;if(K===303||K===304)if(Z.has(X)){let H=Z.get(X).texture;return Q(H,X.mapping)}else{let H=X.image;if(H&&H.height>0){let U=new $W(H.height);return U.fromEquirectangularTexture(J,X),Z.set(X,U),X.addEventListener("dispose",W),Q(U.texture,X.mapping)}else return null}}return X}function W(X){let K=X.target;K.removeEventListener("dispose",W);let H=Z.get(K);if(H!==void 0)Z.delete(K),H.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class K7 extends pZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,X=$+Z,K=$-Z;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,Y=W+H*this.view.width,X-=U*this.view.offsetY,K=X-U*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,X,K,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var M9=4,tQ=[0.125,0.215,0.35,0.446,0.526,0.582],l6=20,NZ=new K7,eQ=new X0,EZ=null,OZ=0,RZ=0,MZ=!1,m6=(1+Math.sqrt(5))/2,F9=1/m6,J$=[new A(-m6,F9,0),new A(m6,F9,0),new A(-F9,0,m6),new A(F9,0,m6),new A(0,m6,-F9),new A(0,m6,F9),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class J7{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){EZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),RZ=this._renderer.getActiveMipmapLevel(),MZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=$$(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Q$(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(EZ,OZ,RZ),this._renderer.xr.enabled=MZ,J.scissorTest=!1,e7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);EZ=this._renderer.getRenderTarget(),OZ=this._renderer.getActiveCubeFace(),RZ=this._renderer.getActiveMipmapLevel(),MZ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=Z$(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Z$(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sX(W)),this._blurMaterial=iX(W,J,Z)}return $}_compileMaterial(J){let Z=new s(this._lodPlanes[0],J);this._renderer.compile(Z,NZ)}_sceneToCubeUV(J,Z,Q,$){let X=new H5(90,1,Z,Q),K=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],U=this._renderer,q=U.autoClear,G=U.toneMapping;U.getClearColor(eQ),U.toneMapping=0,U.autoClear=!1;let V=new U8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),D=new s(new C8,V),O=!1,R=J.background;if(R){if(R.isColor)V.color.copy(R),J.background=null,O=!0}else V.color.copy(eQ),O=!0;for(let N=0;N<6;N++){let F=N%3;if(F===0)X.up.set(0,K[N],0),X.lookAt(H[N],0,0);else if(F===1)X.up.set(0,0,K[N]),X.lookAt(0,H[N],0);else X.up.set(0,K[N],0),X.lookAt(0,0,H[N]);let C=this._cubeSize;if(e7($,F*C,N>2?C:0,C,C),U.setRenderTarget($),O)U.render(D,X);U.render(J,X)}D.geometry.dispose(),D.material.dispose(),U.toneMapping=G,U.autoClear=q,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=$$();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Q$();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new s(this._lodPlanes[0],W),X=W.uniforms;X.envMap.value=J;let K=this._cubeSize;e7(Z,0,0,3*K,2*K),Q.setRenderTarget(Z),Q.render(Y,NZ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),X=J$[($-W-1)%J$.length];this._blur(J,W-1,W,Y,X)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,X){let K=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let U=3,q=new s(this._lodPlanes[$],H),G=H.uniforms,V=this._sizeLods[Q]-1,D=isFinite(W)?Math.PI/(2*V):2*Math.PI/(2*l6-1),O=W/D,R=isFinite(W)?1+Math.floor(U*O):l6;if(R>l6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${l6}`);let N=[],F=0;for(let _=0;_<l6;++_){let P=_/O,v=Math.exp(-P*P/2);if(N.push(v),_===0)F+=v;else if(_<R)F+=2*v}for(let _=0;_<N.length;_++)N[_]=N[_]/F;if(G.envMap.value=J.texture,G.samples.value=R,G.weights.value=N,G.latitudinal.value=Y==="latitudinal",X)G.poleAxis.value=X;let{_lodMax:C}=this;G.dTheta.value=D,G.mipInt.value=C-Q;let E=this._sizeLods[$],B=3*E*($>C-M9?$-C+M9:0),S=4*(this._cubeSize-E);e7(Z,B,S,3*E,2*E),K.setRenderTarget(Z),K.render(q,NZ)}}function sX(J){let Z=[],Q=[],$=[],W=J,Y=J-M9+1+tQ.length;for(let X=0;X<Y;X++){let K=Math.pow(2,W);Q.push(K);let H=1/K;if(X>J-M9)H=tQ[X-J+M9-1];else if(X===0)H=0;$.push(H);let U=1/(K-2),q=-U,G=1+U,V=[q,q,G,q,G,G,q,q,G,G,q,G],D=6,O=6,R=3,N=2,F=1,C=new Float32Array(R*O*D),E=new Float32Array(N*O*D),B=new Float32Array(F*O*D);for(let _=0;_<D;_++){let P=_%3*2/3-1,v=_>2?0:-1,M=[P,v,0,P+0.6666666666666666,v,0,P+0.6666666666666666,v+1,0,P,v,0,P+0.6666666666666666,v+1,0,P,v+1,0];C.set(M,R*O*_),E.set(V,N*O*_);let z=[_,_,_,_,_,_];B.set(z,F*O*_)}let S=new M8;if(S.setAttribute("position",new S8(C,R)),S.setAttribute("uv",new S8(E,N)),S.setAttribute("faceIndex",new S8(B,F)),Z.push(S),W>M9)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function Z$(J,Z,Q){let $=new $5(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function e7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function iX(J,Z,Q){let $=new Float32Array(l6),W=new A(0,1,0);return new h8({name:"SphericalGaussianBlur",defines:{n:l6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:uZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Q$(){return new h8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $$(){return new h8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uZ(),fragmentShader:`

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
	`}function oX(J){let Z=new WeakMap,Q=null;function $(K){if(K&&K.isTexture){let H=K.mapping,U=H===303||H===304,q=H===301||H===302;if(U||q){let G=Z.get(K),V=G!==void 0?G.texture.pmremVersion:0;if(K.isRenderTargetTexture&&K.pmremVersion!==V){if(Q===null)Q=new J7(J);return G=U?Q.fromEquirectangular(K,G):Q.fromCubemap(K,G),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),G.texture}else if(G!==void 0)return G.texture;else{let D=K.image;if(U&&D&&D.height>0||q&&D&&W(D)){if(Q===null)Q=new J7(J);return G=U?Q.fromEquirectangular(K):Q.fromCubemap(K),G.texture.pmremVersion=K.pmremVersion,Z.set(K,G),K.addEventListener("dispose",Y),G.texture}else return null}}}return K}function W(K){let H=0,U=6;for(let q=0;q<U;q++)if(K[q]!==void 0)H++;return H===U}function Y(K){let H=K.target;H.removeEventListener("dispose",Y);let U=Z.get(H);if(U!==void 0)Z.delete(H),U.dispose()}function X(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:X}}function aX(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)n9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function rX(J,Z,Q,$){let W={},Y=new WeakMap;function X(G){let V=G.target;if(V.index!==null)Z.remove(V.index);for(let O in V.attributes)Z.remove(V.attributes[O]);for(let O in V.morphAttributes){let R=V.morphAttributes[O];for(let N=0,F=R.length;N<F;N++)Z.remove(R[N])}V.removeEventListener("dispose",X),delete W[V.id];let D=Y.get(V);if(D)Z.remove(D),Y.delete(V);if($.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Q.memory.geometries--}function K(G,V){if(W[V.id]===!0)return V;return V.addEventListener("dispose",X),W[V.id]=!0,Q.memory.geometries++,V}function H(G){let V=G.attributes;for(let O in V)Z.update(V[O],J.ARRAY_BUFFER);let D=G.morphAttributes;for(let O in D){let R=D[O];for(let N=0,F=R.length;N<F;N++)Z.update(R[N],J.ARRAY_BUFFER)}}function U(G){let V=[],D=G.index,O=G.attributes.position,R=0;if(D!==null){let C=D.array;R=D.version;for(let E=0,B=C.length;E<B;E+=3){let S=C[E+0],_=C[E+1],P=C[E+2];V.push(S,_,_,P,P,S)}}else if(O!==void 0){let C=O.array;R=O.version;for(let E=0,B=C.length/3-1;E<B;E+=3){let S=E+0,_=E+1,P=E+2;V.push(S,_,_,P,P,S)}}else return;let N=new((a$(V))?bZ:hZ)(V,1);N.version=R;let F=Y.get(G);if(F)Z.remove(F);Y.set(G,N)}function q(G){let V=Y.get(G);if(V){let D=G.index;if(D!==null){if(V.version<D.version)U(G)}}else U(G);return Y.get(G)}return{get:K,update:H,getWireframeAttribute:q}}function tX(J,Z,Q){let $;function W(V){$=V}let Y,X;function K(V){Y=V.type,X=V.bytesPerElement}function H(V,D){J.drawElements($,D,Y,V*X),Q.update(D,$,1)}function U(V,D,O){if(O===0)return;J.drawElementsInstanced($,D,Y,V*X,O),Q.update(D,$,O)}function q(V,D,O){if(O===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,D,0,Y,V,0,O);let N=0;for(let F=0;F<O;F++)N+=D[F];Q.update(N,$,1)}function G(V,D,O,R){if(O===0)return;let N=Z.get("WEBGL_multi_draw");if(N===null)for(let F=0;F<V.length;F++)U(V[F]/X,D[F],R[F]);else{N.multiDrawElementsInstancedWEBGL($,D,0,Y,V,0,R,0,O);let F=0;for(let C=0;C<O;C++)F+=D[C]*R[C];Q.update(F,$,1)}}this.setMode=W,this.setIndex=K,this.render=H,this.renderInstances=U,this.renderMultiDraw=q,this.renderMultiDrawInstances=G}function eX(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,X,K){switch(Q.calls++,X){case J.TRIANGLES:Q.triangles+=K*(Y/3);break;case J.LINES:Q.lines+=K*(Y/2);break;case J.LINE_STRIP:Q.lines+=K*(Y-1);break;case J.LINE_LOOP:Q.lines+=K*Y;break;case J.POINTS:Q.points+=K*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",X);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function JK(J,Z,Q){let $=new WeakMap,W=new L8;function Y(X,K,H){let U=X.morphTargetInfluences,q=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,G=q!==void 0?q.length:0,V=$.get(K);if(V===void 0||V.count!==G){let M=function(){P.dispose(),$.delete(K),K.removeEventListener("dispose",M)};if(V!==void 0)V.texture.dispose();let D=K.morphAttributes.position!==void 0,O=K.morphAttributes.normal!==void 0,R=K.morphAttributes.color!==void 0,N=K.morphAttributes.position||[],F=K.morphAttributes.normal||[],C=K.morphAttributes.color||[],E=0;if(D===!0)E=1;if(O===!0)E=2;if(R===!0)E=3;let B=K.attributes.position.count*E,S=1;if(B>Z.maxTextureSize)S=Math.ceil(B/Z.maxTextureSize),B=Z.maxTextureSize;let _=new Float32Array(B*S*4*G),P=new fZ(_,B,S,G);P.type=1015,P.needsUpdate=!0;let v=E*4;for(let z=0;z<G;z++){let T=N[z],f=F[z],h=C[z],l=B*S*4*z;for(let c=0;c<T.count;c++){let r=c*v;if(D===!0)W.fromBufferAttribute(T,c),_[l+r+0]=W.x,_[l+r+1]=W.y,_[l+r+2]=W.z,_[l+r+3]=0;if(O===!0)W.fromBufferAttribute(f,c),_[l+r+4]=W.x,_[l+r+5]=W.y,_[l+r+6]=W.z,_[l+r+7]=0;if(R===!0)W.fromBufferAttribute(h,c),_[l+r+8]=W.x,_[l+r+9]=W.y,_[l+r+10]=W.z,_[l+r+11]=h.itemSize===4?W.w:1}}V={count:G,texture:P,size:new $0(B,S)},$.set(K,V),K.addEventListener("dispose",M)}if(X.isInstancedMesh===!0&&X.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",X.morphTexture,Q);else{let D=0;for(let R=0;R<U.length;R++)D+=U[R];let O=K.morphTargetsRelative?1:1-D;H.getUniforms().setValue(J,"morphTargetBaseInfluence",O),H.getUniforms().setValue(J,"morphTargetInfluences",U)}H.getUniforms().setValue(J,"morphTargetsTexture",V.texture,Q),H.getUniforms().setValue(J,"morphTargetsTextureSize",V.size)}return{update:Y}}function ZK(J,Z,Q,$){let W=new WeakMap;function Y(H){let U=$.render.frame,q=H.geometry,G=Z.get(H,q);if(W.get(G)!==U)Z.update(G),W.set(G,U);if(H.isInstancedMesh){if(H.hasEventListener("dispose",K)===!1)H.addEventListener("dispose",K);if(W.get(H)!==U){if(Q.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Q.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,U)}}if(H.isSkinnedMesh){let V=H.skeleton;if(W.get(V)!==U)V.update(),W.set(V,U)}return G}function X(){W=new WeakMap}function K(H){let U=H.target;if(U.removeEventListener("dispose",K),Q.remove(U.instanceMatrix),U.instanceColor!==null)Q.remove(U.instanceColor)}return{update:Y,dispose:X}}class mZ extends Q5{constructor(J,Z,Q,$,W,Y,X,K,H,U=1026){if(U!==1026&&U!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&U===1026)Q=1014;if(Q===void 0&&U===1027)Q=1020;super(null,$,W,Y,X,K,U,Q,H);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=X!==void 0?X:1003,this.minFilter=K!==void 0?K:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var YW=new Q5,W$=new mZ(1,1),XW=new fZ,KW=new e$,qW=new gZ,Y$=[],X$=[],K$=new Float32Array(16),q$=new Float32Array(9),H$=new Float32Array(4);function L9(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=Y$[W];if(Y===void 0)Y=new Float32Array(W),Y$[W]=Y;if(Z!==0){$.toArray(Y,0);for(let X=1,K=0;X!==Z;++X)K+=Q,J[X].toArray(Y,K)}return Y}function m8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function l8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function IJ(J,Z){let Q=X$[Z];if(Q===void 0)Q=new Int32Array(Z),X$[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function QK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function $K(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(m8(Q,Z))return;J.uniform2fv(this.addr,Z),l8(Q,Z)}}function WK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(m8(Q,Z))return;J.uniform3fv(this.addr,Z),l8(Q,Z)}}function YK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(m8(Q,Z))return;J.uniform4fv(this.addr,Z),l8(Q,Z)}}function XK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(m8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),l8(Q,Z)}else{if(m8(Q,$))return;H$.set($),J.uniformMatrix2fv(this.addr,!1,H$),l8(Q,$)}}function KK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(m8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),l8(Q,Z)}else{if(m8(Q,$))return;q$.set($),J.uniformMatrix3fv(this.addr,!1,q$),l8(Q,$)}}function qK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(m8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),l8(Q,Z)}else{if(m8(Q,$))return;K$.set($),J.uniformMatrix4fv(this.addr,!1,K$),l8(Q,$)}}function HK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function UK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(m8(Q,Z))return;J.uniform2iv(this.addr,Z),l8(Q,Z)}}function VK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(m8(Q,Z))return;J.uniform3iv(this.addr,Z),l8(Q,Z)}}function GK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(m8(Q,Z))return;J.uniform4iv(this.addr,Z),l8(Q,Z)}}function FK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function DK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(m8(Q,Z))return;J.uniform2uiv(this.addr,Z),l8(Q,Z)}}function NK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(m8(Q,Z))return;J.uniform3uiv(this.addr,Z),l8(Q,Z)}}function EK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(m8(Q,Z))return;J.uniform4uiv(this.addr,Z),l8(Q,Z)}}function OK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)W$.compareFunction=515,Y=W$;else Y=YW;Q.setTexture2D(Z||Y,W)}function RK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||KW,W)}function MK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||qW,W)}function zK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||XW,W)}function BK(J){switch(J){case 5126:return QK;case 35664:return $K;case 35665:return WK;case 35666:return YK;case 35674:return XK;case 35675:return KK;case 35676:return qK;case 5124:case 35670:return HK;case 35667:case 35671:return UK;case 35668:case 35672:return VK;case 35669:case 35673:return GK;case 5125:return FK;case 36294:return DK;case 36295:return NK;case 36296:return EK;case 35678:case 36198:case 36298:case 36306:case 35682:return OK;case 35679:case 36299:case 36307:return RK;case 35680:case 36300:case 36308:case 36293:return MK;case 36289:case 36303:case 36311:case 36292:return zK}}function _K(J,Z){J.uniform1fv(this.addr,Z)}function LK(J,Z){let Q=L9(Z,this.size,2);J.uniform2fv(this.addr,Q)}function CK(J,Z){let Q=L9(Z,this.size,3);J.uniform3fv(this.addr,Q)}function PK(J,Z){let Q=L9(Z,this.size,4);J.uniform4fv(this.addr,Q)}function AK(J,Z){let Q=L9(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function IK(J,Z){let Q=L9(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function kK(J,Z){let Q=L9(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function wK(J,Z){J.uniform1iv(this.addr,Z)}function TK(J,Z){J.uniform2iv(this.addr,Z)}function SK(J,Z){J.uniform3iv(this.addr,Z)}function vK(J,Z){J.uniform4iv(this.addr,Z)}function jK(J,Z){J.uniform1uiv(this.addr,Z)}function xK(J,Z){J.uniform2uiv(this.addr,Z)}function yK(J,Z){J.uniform3uiv(this.addr,Z)}function fK(J,Z){J.uniform4uiv(this.addr,Z)}function hK(J,Z,Q){let $=this.cache,W=Z.length,Y=IJ(Q,W);if(!m8($,Y))J.uniform1iv(this.addr,Y),l8($,Y);for(let X=0;X!==W;++X)Q.setTexture2D(Z[X]||YW,Y[X])}function bK(J,Z,Q){let $=this.cache,W=Z.length,Y=IJ(Q,W);if(!m8($,Y))J.uniform1iv(this.addr,Y),l8($,Y);for(let X=0;X!==W;++X)Q.setTexture3D(Z[X]||KW,Y[X])}function pK(J,Z,Q){let $=this.cache,W=Z.length,Y=IJ(Q,W);if(!m8($,Y))J.uniform1iv(this.addr,Y),l8($,Y);for(let X=0;X!==W;++X)Q.setTextureCube(Z[X]||qW,Y[X])}function gK(J,Z,Q){let $=this.cache,W=Z.length,Y=IJ(Q,W);if(!m8($,Y))J.uniform1iv(this.addr,Y),l8($,Y);for(let X=0;X!==W;++X)Q.setTexture2DArray(Z[X]||XW,Y[X])}function uK(J){switch(J){case 5126:return _K;case 35664:return LK;case 35665:return CK;case 35666:return PK;case 35674:return AK;case 35675:return IK;case 35676:return kK;case 5124:case 35670:return wK;case 35667:case 35671:return TK;case 35668:case 35672:return SK;case 35669:case 35673:return vK;case 5125:return jK;case 36294:return xK;case 36295:return yK;case 36296:return fK;case 35678:case 36198:case 36298:case 36306:case 35682:return hK;case 35679:case 36299:case 36307:return bK;case 35680:case 36300:case 36308:case 36293:return pK;case 36289:case 36303:case 36311:case 36292:return gK}}class HW{constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=BK(Z.type)}}class UW{constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=uK(Z.type)}}class VW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let X=$[W];X.setValue(J,Z[X.id],Q)}}}var zZ=/(\w+)(\])?(\[|\.)?/g;function U$(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function mK(J,Z,Q){let $=J.name,W=$.length;zZ.lastIndex=0;while(!0){let Y=zZ.exec($),X=zZ.lastIndex,K=Y[1],H=Y[2]==="]",U=Y[3];if(H)K=K|0;if(U===void 0||U==="["&&X+2===W){U$(Q,U===void 0?new HW(K,J,Z):new UW(K,J,Z));break}else{let G=Q.map[K];if(G===void 0)G=new VW(K),U$(Q,G);Q=G}}}class a9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);mK(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let X=Z[W],K=Q[X.id];if(K.needsUpdate!==!1)X.setValue(J,K.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function V$(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var lK=37297,dK=0;function cK(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let X=W;X<Y;X++){let K=X+1;$.push(`${K===Z?">":" "} ${K}: ${Q[X]}`)}return $.join(`
`)}var G$=new Y8;function nK(J){N8._getMatrix(G$,N8.workingColorSpace,J);let Z=`mat3( ${G$.elements.map((Q)=>Q.toFixed(4))} )`;switch(N8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function F$(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let X=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+cK(J.getShaderSource(Z),X)}else return W}function sK(J,Z){let Q=nK(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function iK(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var JJ=new A;function oK(){N8.getLuminanceCoefficients(JJ);let J=JJ.x.toFixed(4),Z=JJ.y.toFixed(4),Q=JJ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function aK(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(s9).join(`
`)}function rK(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function tK(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),X=Y.name,K=1;if(Y.type===J.FLOAT_MAT2)K=2;if(Y.type===J.FLOAT_MAT3)K=3;if(Y.type===J.FLOAT_MAT4)K=4;Q[X]={type:Y.type,location:J.getAttribLocation(Z,X),locationSize:K}}return Q}function s9(J){return J!==""}function D$(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function N$(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var eK=/^[ \t]*#include +<([\w\d./]+)>/gm;function kZ(J){return J.replace(eK,Zq)}var Jq=new Map;function Zq(J,Z){let Q=H8[Z];if(Q===void 0){let $=Jq.get(Z);if($!==void 0)Q=H8[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return kZ(Q)}var Qq=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E$(J){return J.replace(Qq,$q)}function $q(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function O$(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function Wq(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function Yq(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function Xq(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function Kq(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function qq(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function Hq(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,X=Q.vertexShader,K=Q.fragmentShader,H=Wq(Q),U=Yq(Q),q=Xq(Q),G=Kq(Q),V=qq(Q),D=aK(Q),O=rK(Y),R=W.createProgram(),N,F,C=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(s9).join(`
`),N.length>0)N+=`
`;if(F=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O].filter(s9).join(`
`),F.length>0)F+=`
`}else N=[O$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+q:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(s9).join(`
`),F=[O$(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,O,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+U:"",Q.envMap?"#define "+q:"",Q.envMap?"#define "+G:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?H8.tonemapping_pars_fragment:"",Q.toneMapping!==0?iK("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",H8.colorspace_pars_fragment,sK("linearToOutputTexel",Q.outputColorSpace),oK(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(s9).join(`
`);if(X=kZ(X),X=D$(X,Q),X=N$(X,Q),K=kZ(K),K=D$(K,Q),K=N$(K,Q),X=E$(X),K=E$(K),Q.isRawShaderMaterial!==!0)C=`#version 300 es
`,N=[D,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,F=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let E=C+N+X,B=C+F+K,S=V$(W,W.VERTEX_SHADER,E),_=V$(W,W.FRAGMENT_SHADER,B);if(W.attachShader(R,S),W.attachShader(R,_),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function P(T){if(J.debug.checkShaderErrors){let f=W.getProgramInfoLog(R).trim(),h=W.getShaderInfoLog(S).trim(),l=W.getShaderInfoLog(_).trim(),c=!0,r=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(c=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,S,_);else{let V0=F$(W,S,"vertex"),o=F$(W,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+f+`
`+V0+`
`+o)}else if(f!=="")console.warn("THREE.WebGLProgram: Program Info Log:",f);else if(h===""||l==="")r=!1;if(r)T.diagnostics={runnable:c,programLog:f,vertexShader:{log:h,prefix:N},fragmentShader:{log:l,prefix:F}}}W.deleteShader(S),W.deleteShader(_),v=new a9(W,R),M=tK(W,R)}let v;this.getUniforms=function(){if(v===void 0)P(this);return v};let M;this.getAttributes=function(){if(M===void 0)P(this);return M};let z=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(z===!1)z=W.getProgramParameter(R,lK);return z},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=dK++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=S,this.fragmentShader=_,this}var Uq=0;class GW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new FW(J),Z.set(J,Q);return Q}}class FW{constructor(J){this.id=Uq++,this.code=J,this.usedTimes=0}}function Vq(J,Z,Q,$,W,Y,X){let K=new PJ,H=new GW,U=new Set,q=[],G=W.logarithmicDepthBuffer,V=W.vertexTextures,D=W.precision,O={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(M){if(U.add(M),M===0)return"uv";return`uv${M}`}function N(M,z,T,f,h){let l=f.fog,c=h.geometry,r=M.isMeshStandardMaterial?f.environment:null,V0=(M.isMeshStandardMaterial?Q:Z).get(M.envMap||r),o=!!V0&&V0.mapping===306?V0.image.height:null,q0=O[M.type];if(M.precision!==null){if(D=W.getMaxPrecision(M.precision),D!==M.precision)console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",D,"instead.")}let L0=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,n0=L0!==void 0?L0.length:0,o0=0;if(c.morphAttributes.position!==void 0)o0=1;if(c.morphAttributes.normal!==void 0)o0=2;if(c.morphAttributes.color!==void 0)o0=3;let K0,M0,c0,h0;if(q0){let E8=l5[q0];K0=E8.vertexShader,M0=E8.fragmentShader}else K0=M.vertexShader,M0=M.fragmentShader,H.update(M),c0=H.getVertexShaderID(M),h0=H.getFragmentShaderID(M);let A0=J.getRenderTarget(),i0=J.state.buffers.depth.getReversed(),W8=h.isInstancedMesh===!0,a0=h.isBatchedMesh===!0,D0=!!M.map,P0=!!M.matcap,y=!!V0,x0=!!M.aoMap,z0=!!M.lightMap,u0=!!M.bumpMap,R0=!!M.normalMap,Q0=!!M.displacementMap,H0=!!M.emissiveMap,Y0=!!M.metalnessMap,j=!!M.roughnessMap,L=M.anisotropy>0,m=M.clearcoat>0,e=M.dispersion>0,Z0=M.iridescence>0,J0=M.sheen>0,g0=M.transmission>0,w0=L&&!!M.anisotropyMap,I0=m&&!!M.clearcoatMap,e0=m&&!!M.clearcoatNormalMap,B0=m&&!!M.clearcoatRoughnessMap,p0=Z0&&!!M.iridescenceMap,K8=Z0&&!!M.iridescenceThicknessMap,r0=J0&&!!M.sheenColorMap,b0=J0&&!!M.sheenRoughnessMap,$8=!!M.specularMap,q8=!!M.specularColorMap,k8=!!M.specularIntensityMap,p=g0&&!!M.transmissionMap,O0=g0&&!!M.thicknessMap,U0=!!M.gradientMap,G0=!!M.alphaMap,v0=M.alphaTest>0,_0=!!M.alphaHash,Q8=!!M.extensions,w8=0;if(M.toneMapped){if(A0===null||A0.isXRRenderTarget===!0)w8=J.toneMapping}let p8={shaderID:q0,shaderType:M.type,shaderName:M.name,vertexShader:K0,fragmentShader:M0,defines:M.defines,customVertexShaderID:c0,customFragmentShaderID:h0,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:D,batching:a0,batchingColor:a0&&h._colorsTexture!==null,instancing:W8,instancingColor:W8&&h.instanceColor!==null,instancingMorph:W8&&h.morphTexture!==null,supportsVertexTextures:V,outputColorSpace:A0===null?J.outputColorSpace:A0.isXRRenderTarget===!0?A0.texture.colorSpace:"srgb-linear",alphaToCoverage:!!M.alphaToCoverage,map:D0,matcap:P0,envMap:y,envMapMode:y&&V0.mapping,envMapCubeUVHeight:o,aoMap:x0,lightMap:z0,bumpMap:u0,normalMap:R0,displacementMap:V&&Q0,emissiveMap:H0,normalMapObjectSpace:R0&&M.normalMapType===1,normalMapTangentSpace:R0&&M.normalMapType===0,metalnessMap:Y0,roughnessMap:j,anisotropy:L,anisotropyMap:w0,clearcoat:m,clearcoatMap:I0,clearcoatNormalMap:e0,clearcoatRoughnessMap:B0,dispersion:e,iridescence:Z0,iridescenceMap:p0,iridescenceThicknessMap:K8,sheen:J0,sheenColorMap:r0,sheenRoughnessMap:b0,specularMap:$8,specularColorMap:q8,specularIntensityMap:k8,transmission:g0,transmissionMap:p,thicknessMap:O0,gradientMap:U0,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:G0,alphaTest:v0,alphaHash:_0,combine:M.combine,mapUv:D0&&R(M.map.channel),aoMapUv:x0&&R(M.aoMap.channel),lightMapUv:z0&&R(M.lightMap.channel),bumpMapUv:u0&&R(M.bumpMap.channel),normalMapUv:R0&&R(M.normalMap.channel),displacementMapUv:Q0&&R(M.displacementMap.channel),emissiveMapUv:H0&&R(M.emissiveMap.channel),metalnessMapUv:Y0&&R(M.metalnessMap.channel),roughnessMapUv:j&&R(M.roughnessMap.channel),anisotropyMapUv:w0&&R(M.anisotropyMap.channel),clearcoatMapUv:I0&&R(M.clearcoatMap.channel),clearcoatNormalMapUv:e0&&R(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B0&&R(M.clearcoatRoughnessMap.channel),iridescenceMapUv:p0&&R(M.iridescenceMap.channel),iridescenceThicknessMapUv:K8&&R(M.iridescenceThicknessMap.channel),sheenColorMapUv:r0&&R(M.sheenColorMap.channel),sheenRoughnessMapUv:b0&&R(M.sheenRoughnessMap.channel),specularMapUv:$8&&R(M.specularMap.channel),specularColorMapUv:q8&&R(M.specularColorMap.channel),specularIntensityMapUv:k8&&R(M.specularIntensityMap.channel),transmissionMapUv:p&&R(M.transmissionMap.channel),thicknessMapUv:O0&&R(M.thicknessMap.channel),alphaMapUv:G0&&R(M.alphaMap.channel),vertexTangents:!!c.attributes.tangent&&(R0||L),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!c.attributes.color&&c.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!c.attributes.uv&&(D0||G0),fog:!!l,useFog:M.fog===!0,fogExp2:!!l&&l.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:G,reverseDepthBuffer:i0,skinning:h.isSkinnedMesh===!0,morphTargets:c.morphAttributes.position!==void 0,morphNormals:c.morphAttributes.normal!==void 0,morphColors:c.morphAttributes.color!==void 0,morphTargetsCount:n0,morphTextureStride:o0,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:X.numPlanes,numClipIntersection:X.numIntersection,dithering:M.dithering,shadowMapEnabled:J.shadowMap.enabled&&T.length>0,shadowMapType:J.shadowMap.type,toneMapping:w8,decodeVideoTexture:D0&&M.map.isVideoTexture===!0&&N8.getTransfer(M.map.colorSpace)==="srgb",decodeVideoTextureEmissive:H0&&M.emissiveMap.isVideoTexture===!0&&N8.getTransfer(M.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Q8&&M.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Q8&&M.extensions.multiDraw===!0||a0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return p8.vertexUv1s=U.has(1),p8.vertexUv2s=U.has(2),p8.vertexUv3s=U.has(3),U.clear(),p8}function F(M){let z=[];if(M.shaderID)z.push(M.shaderID);else z.push(M.customVertexShaderID),z.push(M.customFragmentShaderID);if(M.defines!==void 0)for(let T in M.defines)z.push(T),z.push(M.defines[T]);if(M.isRawShaderMaterial===!1)C(z,M),E(z,M),z.push(J.outputColorSpace);return z.push(M.customProgramCacheKey),z.join()}function C(M,z){M.push(z.precision),M.push(z.outputColorSpace),M.push(z.envMapMode),M.push(z.envMapCubeUVHeight),M.push(z.mapUv),M.push(z.alphaMapUv),M.push(z.lightMapUv),M.push(z.aoMapUv),M.push(z.bumpMapUv),M.push(z.normalMapUv),M.push(z.displacementMapUv),M.push(z.emissiveMapUv),M.push(z.metalnessMapUv),M.push(z.roughnessMapUv),M.push(z.anisotropyMapUv),M.push(z.clearcoatMapUv),M.push(z.clearcoatNormalMapUv),M.push(z.clearcoatRoughnessMapUv),M.push(z.iridescenceMapUv),M.push(z.iridescenceThicknessMapUv),M.push(z.sheenColorMapUv),M.push(z.sheenRoughnessMapUv),M.push(z.specularMapUv),M.push(z.specularColorMapUv),M.push(z.specularIntensityMapUv),M.push(z.transmissionMapUv),M.push(z.thicknessMapUv),M.push(z.combine),M.push(z.fogExp2),M.push(z.sizeAttenuation),M.push(z.morphTargetsCount),M.push(z.morphAttributeCount),M.push(z.numDirLights),M.push(z.numPointLights),M.push(z.numSpotLights),M.push(z.numSpotLightMaps),M.push(z.numHemiLights),M.push(z.numRectAreaLights),M.push(z.numDirLightShadows),M.push(z.numPointLightShadows),M.push(z.numSpotLightShadows),M.push(z.numSpotLightShadowsWithMaps),M.push(z.numLightProbes),M.push(z.shadowMapType),M.push(z.toneMapping),M.push(z.numClippingPlanes),M.push(z.numClipIntersection),M.push(z.depthPacking)}function E(M,z){if(K.disableAll(),z.supportsVertexTextures)K.enable(0);if(z.instancing)K.enable(1);if(z.instancingColor)K.enable(2);if(z.instancingMorph)K.enable(3);if(z.matcap)K.enable(4);if(z.envMap)K.enable(5);if(z.normalMapObjectSpace)K.enable(6);if(z.normalMapTangentSpace)K.enable(7);if(z.clearcoat)K.enable(8);if(z.iridescence)K.enable(9);if(z.alphaTest)K.enable(10);if(z.vertexColors)K.enable(11);if(z.vertexAlphas)K.enable(12);if(z.vertexUv1s)K.enable(13);if(z.vertexUv2s)K.enable(14);if(z.vertexUv3s)K.enable(15);if(z.vertexTangents)K.enable(16);if(z.anisotropy)K.enable(17);if(z.alphaHash)K.enable(18);if(z.batching)K.enable(19);if(z.dispersion)K.enable(20);if(z.batchingColor)K.enable(21);if(M.push(K.mask),K.disableAll(),z.fog)K.enable(0);if(z.useFog)K.enable(1);if(z.flatShading)K.enable(2);if(z.logarithmicDepthBuffer)K.enable(3);if(z.reverseDepthBuffer)K.enable(4);if(z.skinning)K.enable(5);if(z.morphTargets)K.enable(6);if(z.morphNormals)K.enable(7);if(z.morphColors)K.enable(8);if(z.premultipliedAlpha)K.enable(9);if(z.shadowMapEnabled)K.enable(10);if(z.doubleSided)K.enable(11);if(z.flipSided)K.enable(12);if(z.useDepthPacking)K.enable(13);if(z.dithering)K.enable(14);if(z.transmission)K.enable(15);if(z.sheen)K.enable(16);if(z.opaque)K.enable(17);if(z.pointsUvs)K.enable(18);if(z.decodeVideoTexture)K.enable(19);if(z.decodeVideoTextureEmissive)K.enable(20);if(z.alphaToCoverage)K.enable(21);M.push(K.mask)}function B(M){let z=O[M.type],T;if(z){let f=l5[z];T=E6.clone(f.uniforms)}else T=M.uniforms;return T}function S(M,z){let T;for(let f=0,h=q.length;f<h;f++){let l=q[f];if(l.cacheKey===z){T=l,++T.usedTimes;break}}if(T===void 0)T=new Hq(J,z,M,Y),q.push(T);return T}function _(M){if(--M.usedTimes===0){let z=q.indexOf(M);q[z]=q[q.length-1],q.pop(),M.destroy()}}function P(M){H.remove(M)}function v(){H.dispose()}return{getParameters:N,getProgramCacheKey:F,getUniforms:B,acquireProgram:S,releaseProgram:_,releaseShaderCache:P,programs:q,dispose:v}}function Gq(){let J=new WeakMap;function Z(X){return J.has(X)}function Q(X){let K=J.get(X);if(K===void 0)K={},J.set(X,K);return K}function $(X){J.delete(X)}function W(X,K,H){J.get(X)[K]=H}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function Fq(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function R$(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function M$(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function X(G,V,D,O,R,N){let F=J[Z];if(F===void 0)F={id:G.id,object:G,geometry:V,material:D,groupOrder:O,renderOrder:G.renderOrder,z:R,group:N},J[Z]=F;else F.id=G.id,F.object=G,F.geometry=V,F.material=D,F.groupOrder=O,F.renderOrder=G.renderOrder,F.z=R,F.group=N;return Z++,F}function K(G,V,D,O,R,N){let F=X(G,V,D,O,R,N);if(D.transmission>0)$.push(F);else if(D.transparent===!0)W.push(F);else Q.push(F)}function H(G,V,D,O,R,N){let F=X(G,V,D,O,R,N);if(D.transmission>0)$.unshift(F);else if(D.transparent===!0)W.unshift(F);else Q.unshift(F)}function U(G,V){if(Q.length>1)Q.sort(G||Fq);if($.length>1)$.sort(V||R$);if(W.length>1)W.sort(V||R$)}function q(){for(let G=Z,V=J.length;G<V;G++){let D=J[G];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:K,unshift:H,finish:q,sort:U}}function Dq(){let J=new WeakMap;function Z($,W){let Y=J.get($),X;if(Y===void 0)X=new M$,J.set($,[X]);else if(W>=Y.length)X=new M$,Y.push(X);else X=Y[W];return X}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function Nq(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new A,color:new X0};break;case"SpotLight":Q={position:new A,direction:new A,color:new X0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new A,color:new X0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new A,skyColor:new X0,groundColor:new X0};break;case"RectAreaLight":Q={color:new X0,position:new A,halfWidth:new A,halfHeight:new A};break}return J[Z.id]=Q,Q}}}function Eq(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var Oq=0;function Rq(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function Mq(J){let Z=new Nq,Q=Eq(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)$.probe.push(new A);let W=new A,Y=new O8,X=new O8;function K(U){let q=0,G=0,V=0;for(let M=0;M<9;M++)$.probe[M].set(0,0,0);let D=0,O=0,R=0,N=0,F=0,C=0,E=0,B=0,S=0,_=0,P=0;U.sort(Rq);for(let M=0,z=U.length;M<z;M++){let T=U[M],f=T.color,h=T.intensity,l=T.distance,c=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)q+=f.r*h,G+=f.g*h,V+=f.b*h;else if(T.isLightProbe){for(let r=0;r<9;r++)$.probe[r].addScaledVector(T.sh.coefficients[r],h);P++}else if(T.isDirectionalLight){let r=Z.get(T);if(r.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V0=T.shadow,o=Q.get(T);o.shadowIntensity=V0.intensity,o.shadowBias=V0.bias,o.shadowNormalBias=V0.normalBias,o.shadowRadius=V0.radius,o.shadowMapSize=V0.mapSize,$.directionalShadow[D]=o,$.directionalShadowMap[D]=c,$.directionalShadowMatrix[D]=T.shadow.matrix,C++}$.directional[D]=r,D++}else if(T.isSpotLight){let r=Z.get(T);r.position.setFromMatrixPosition(T.matrixWorld),r.color.copy(f).multiplyScalar(h),r.distance=l,r.coneCos=Math.cos(T.angle),r.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),r.decay=T.decay,$.spot[R]=r;let V0=T.shadow;if(T.map){if($.spotLightMap[S]=T.map,S++,V0.updateMatrices(T),T.castShadow)_++}if($.spotLightMatrix[R]=V0.matrix,T.castShadow){let o=Q.get(T);o.shadowIntensity=V0.intensity,o.shadowBias=V0.bias,o.shadowNormalBias=V0.normalBias,o.shadowRadius=V0.radius,o.shadowMapSize=V0.mapSize,$.spotShadow[R]=o,$.spotShadowMap[R]=c,B++}R++}else if(T.isRectAreaLight){let r=Z.get(T);r.color.copy(f).multiplyScalar(h),r.halfWidth.set(T.width*0.5,0,0),r.halfHeight.set(0,T.height*0.5,0),$.rectArea[N]=r,N++}else if(T.isPointLight){let r=Z.get(T);if(r.color.copy(T.color).multiplyScalar(T.intensity),r.distance=T.distance,r.decay=T.decay,T.castShadow){let V0=T.shadow,o=Q.get(T);o.shadowIntensity=V0.intensity,o.shadowBias=V0.bias,o.shadowNormalBias=V0.normalBias,o.shadowRadius=V0.radius,o.shadowMapSize=V0.mapSize,o.shadowCameraNear=V0.camera.near,o.shadowCameraFar=V0.camera.far,$.pointShadow[O]=o,$.pointShadowMap[O]=c,$.pointShadowMatrix[O]=T.shadow.matrix,E++}$.point[O]=r,O++}else if(T.isHemisphereLight){let r=Z.get(T);r.skyColor.copy(T.color).multiplyScalar(h),r.groundColor.copy(T.groundColor).multiplyScalar(h),$.hemi[F]=r,F++}}if(N>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=T0.LTC_FLOAT_1,$.rectAreaLTC2=T0.LTC_FLOAT_2;else $.rectAreaLTC1=T0.LTC_HALF_1,$.rectAreaLTC2=T0.LTC_HALF_2;$.ambient[0]=q,$.ambient[1]=G,$.ambient[2]=V;let v=$.hash;if(v.directionalLength!==D||v.pointLength!==O||v.spotLength!==R||v.rectAreaLength!==N||v.hemiLength!==F||v.numDirectionalShadows!==C||v.numPointShadows!==E||v.numSpotShadows!==B||v.numSpotMaps!==S||v.numLightProbes!==P)$.directional.length=D,$.spot.length=R,$.rectArea.length=N,$.point.length=O,$.hemi.length=F,$.directionalShadow.length=C,$.directionalShadowMap.length=C,$.pointShadow.length=E,$.pointShadowMap.length=E,$.spotShadow.length=B,$.spotShadowMap.length=B,$.directionalShadowMatrix.length=C,$.pointShadowMatrix.length=E,$.spotLightMatrix.length=B+S-_,$.spotLightMap.length=S,$.numSpotLightShadowsWithMaps=_,$.numLightProbes=P,v.directionalLength=D,v.pointLength=O,v.spotLength=R,v.rectAreaLength=N,v.hemiLength=F,v.numDirectionalShadows=C,v.numPointShadows=E,v.numSpotShadows=B,v.numSpotMaps=S,v.numLightProbes=P,$.version=Oq++}function H(U,q){let G=0,V=0,D=0,O=0,R=0,N=q.matrixWorldInverse;for(let F=0,C=U.length;F<C;F++){let E=U[F];if(E.isDirectionalLight){let B=$.directional[G];B.direction.setFromMatrixPosition(E.matrixWorld),W.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(N),G++}else if(E.isSpotLight){let B=$.spot[D];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),B.direction.setFromMatrixPosition(E.matrixWorld),W.setFromMatrixPosition(E.target.matrixWorld),B.direction.sub(W),B.direction.transformDirection(N),D++}else if(E.isRectAreaLight){let B=$.rectArea[O];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),X.identity(),Y.copy(E.matrixWorld),Y.premultiply(N),X.extractRotation(Y),B.halfWidth.set(E.width*0.5,0,0),B.halfHeight.set(0,E.height*0.5,0),B.halfWidth.applyMatrix4(X),B.halfHeight.applyMatrix4(X),O++}else if(E.isPointLight){let B=$.point[V];B.position.setFromMatrixPosition(E.matrixWorld),B.position.applyMatrix4(N),V++}else if(E.isHemisphereLight){let B=$.hemi[R];B.direction.setFromMatrixPosition(E.matrixWorld),B.direction.transformDirection(N),R++}}}return{setup:K,setupView:H,state:$}}function z$(J){let Z=new Mq(J),Q=[],$=[];function W(q){U.camera=q,Q.length=0,$.length=0}function Y(q){Q.push(q)}function X(q){$.push(q)}function K(){Z.setup(Q)}function H(q){Z.setupView(Q,q)}let U={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:U,setupLights:K,setupLightsView:H,pushLight:Y,pushShadow:X}}function zq(J){let Z=new WeakMap;function Q(W,Y=0){let X=Z.get(W),K;if(X===void 0)K=new z$(J),Z.set(W,[K]);else if(Y>=X.length)K=new z$(J),X.push(K);else K=X[Y];return K}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class DW extends J6{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class NW extends J6{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var Bq=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_q=`uniform sampler2D shadow_pass;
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
}`;function Lq(J,Z,Q){let $=new AJ,W=new $0,Y=new $0,X=new L8,K=new DW({depthPacking:3201}),H=new NW,U={},q=Q.maxTextureSize,G={[0]:1,[1]:0,[2]:2},V=new h8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $0},radius:{value:4}},vertexShader:Bq,fragmentShader:_q}),D=V.clone();D.defines.HORIZONTAL_PASS=1;let O=new M8;O.setAttribute("position",new S8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new s(O,V),N=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let F=this.type;this.render=function(_,P,v){if(N.enabled===!1)return;if(N.autoUpdate===!1&&N.needsUpdate===!1)return;if(_.length===0)return;let M=J.getRenderTarget(),z=J.getActiveCubeFace(),T=J.getActiveMipmapLevel(),f=J.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let h=F!==3&&this.type===3,l=F===3&&this.type!==3;for(let c=0,r=_.length;c<r;c++){let V0=_[c],o=V0.shadow;if(o===void 0){console.warn("THREE.WebGLShadowMap:",V0,"has no shadow.");continue}if(o.autoUpdate===!1&&o.needsUpdate===!1)continue;W.copy(o.mapSize);let q0=o.getFrameExtents();if(W.multiply(q0),Y.copy(o.mapSize),W.x>q||W.y>q){if(W.x>q)Y.x=Math.floor(q/q0.x),W.x=Y.x*q0.x,o.mapSize.x=Y.x;if(W.y>q)Y.y=Math.floor(q/q0.y),W.y=Y.y*q0.y,o.mapSize.y=Y.y}if(o.map===null||h===!0||l===!0){let n0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(o.map!==null)o.map.dispose();o.map=new $5(W.x,W.y,n0),o.map.texture.name=V0.name+".shadowMap",o.camera.updateProjectionMatrix()}J.setRenderTarget(o.map),J.clear();let L0=o.getViewportCount();for(let n0=0;n0<L0;n0++){let o0=o.getViewport(n0);X.set(Y.x*o0.x,Y.y*o0.y,Y.x*o0.z,Y.y*o0.w),f.viewport(X),o.updateMatrices(V0,n0),$=o.getFrustum(),B(P,v,o.camera,V0,this.type)}if(o.isPointLightShadow!==!0&&this.type===3)C(o,v);o.needsUpdate=!1}F=this.type,N.needsUpdate=!1,J.setRenderTarget(M,z,T)};function C(_,P){let v=Z.update(R);if(V.defines.VSM_SAMPLES!==_.blurSamples)V.defines.VSM_SAMPLES=_.blurSamples,D.defines.VSM_SAMPLES=_.blurSamples,V.needsUpdate=!0,D.needsUpdate=!0;if(_.mapPass===null)_.mapPass=new $5(W.x,W.y);V.uniforms.shadow_pass.value=_.map.texture,V.uniforms.resolution.value=_.mapSize,V.uniforms.radius.value=_.radius,J.setRenderTarget(_.mapPass),J.clear(),J.renderBufferDirect(P,null,v,V,R,null),D.uniforms.shadow_pass.value=_.mapPass.texture,D.uniforms.resolution.value=_.mapSize,D.uniforms.radius.value=_.radius,J.setRenderTarget(_.map),J.clear(),J.renderBufferDirect(P,null,v,D,R,null)}function E(_,P,v,M){let z=null,T=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)z=T;else if(z=v.isPointLight===!0?H:K,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let f=z.uuid,h=P.uuid,l=U[f];if(l===void 0)l={},U[f]=l;let c=l[h];if(c===void 0)c=z.clone(),l[h]=c,P.addEventListener("dispose",S);z=c}if(z.visible=P.visible,z.wireframe=P.wireframe,M===3)z.side=P.shadowSide!==null?P.shadowSide:P.side;else z.side=P.shadowSide!==null?P.shadowSide:G[P.side];if(z.alphaMap=P.alphaMap,z.alphaTest=P.alphaTest,z.map=P.map,z.clipShadows=P.clipShadows,z.clippingPlanes=P.clippingPlanes,z.clipIntersection=P.clipIntersection,z.displacementMap=P.displacementMap,z.displacementScale=P.displacementScale,z.displacementBias=P.displacementBias,z.wireframeLinewidth=P.wireframeLinewidth,z.linewidth=P.linewidth,v.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let f=J.properties.get(z);f.light=v}return z}function B(_,P,v,M,z){if(_.visible===!1)return;if(_.layers.test(P.layers)&&(_.isMesh||_.isLine||_.isPoints)){if((_.castShadow||_.receiveShadow&&z===3)&&(!_.frustumCulled||$.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let h=Z.update(_),l=_.material;if(Array.isArray(l)){let c=h.groups;for(let r=0,V0=c.length;r<V0;r++){let o=c[r],q0=l[o.materialIndex];if(q0&&q0.visible){let L0=E(_,q0,M,z);_.onBeforeShadow(J,_,P,v,h,L0,o),J.renderBufferDirect(v,null,h,L0,_,o),_.onAfterShadow(J,_,P,v,h,L0,o)}}}else if(l.visible){let c=E(_,l,M,z);_.onBeforeShadow(J,_,P,v,h,c,null),J.renderBufferDirect(v,null,h,c,_,null),_.onAfterShadow(J,_,P,v,h,c,null)}}}let f=_.children;for(let h=0,l=f.length;h<l;h++)B(f[h],P,v,M,z)}function S(_){_.target.removeEventListener("dispose",S);for(let v in U){let M=U[v],z=_.target.uuid;if(z in M)M[z].dispose(),delete M[z]}}}var Cq={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function Pq(J,Z){function Q(){let p=!1,O0=new L8,U0=null,G0=new L8(0,0,0,0);return{setMask:function(v0){if(U0!==v0&&!p)J.colorMask(v0,v0,v0,v0),U0=v0},setLocked:function(v0){p=v0},setClear:function(v0,_0,Q8,w8,p8){if(p8===!0)v0*=w8,_0*=w8,Q8*=w8;if(O0.set(v0,_0,Q8,w8),G0.equals(O0)===!1)J.clearColor(v0,_0,Q8,w8),G0.copy(O0)},reset:function(){p=!1,U0=null,G0.set(-1,0,0,0)}}}function $(){let p=!1,O0=!1,U0=null,G0=null,v0=null;return{setReversed:function(_0){if(O0!==_0){let Q8=Z.get("EXT_clip_control");if(O0)Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.ZERO_TO_ONE_EXT);else Q8.clipControlEXT(Q8.LOWER_LEFT_EXT,Q8.NEGATIVE_ONE_TO_ONE_EXT);let w8=v0;v0=null,this.setClear(w8)}O0=_0},getReversed:function(){return O0},setTest:function(_0){if(_0)A0(J.DEPTH_TEST);else i0(J.DEPTH_TEST)},setMask:function(_0){if(U0!==_0&&!p)J.depthMask(_0),U0=_0},setFunc:function(_0){if(O0)_0=Cq[_0];if(G0!==_0){switch(_0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}G0=_0}},setLocked:function(_0){p=_0},setClear:function(_0){if(v0!==_0){if(O0)_0=1-_0;J.clearDepth(_0),v0=_0}},reset:function(){p=!1,U0=null,G0=null,v0=null,O0=!1}}}function W(){let p=!1,O0=null,U0=null,G0=null,v0=null,_0=null,Q8=null,w8=null,p8=null;return{setTest:function(E8){if(!p)if(E8)A0(J.STENCIL_TEST);else i0(J.STENCIL_TEST)},setMask:function(E8){if(O0!==E8&&!p)J.stencilMask(E8),O0=E8},setFunc:function(E8,B5,_5){if(U0!==E8||G0!==B5||v0!==_5)J.stencilFunc(E8,B5,_5),U0=E8,G0=B5,v0=_5},setOp:function(E8,B5,_5){if(_0!==E8||Q8!==B5||w8!==_5)J.stencilOp(E8,B5,_5),_0=E8,Q8=B5,w8=_5},setLocked:function(E8){p=E8},setClear:function(E8){if(p8!==E8)J.clearStencil(E8),p8=E8},reset:function(){p=!1,O0=null,U0=null,G0=null,v0=null,_0=null,Q8=null,w8=null,p8=null}}}let Y=new Q,X=new $,K=new W,H=new WeakMap,U=new WeakMap,q={},G={},V=new WeakMap,D=[],O=null,R=!1,N=null,F=null,C=null,E=null,B=null,S=null,_=null,P=new X0(0,0,0),v=0,M=!1,z=null,T=null,f=null,h=null,l=null,c=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),r=!1,V0=0,o=J.getParameter(J.VERSION);if(o.indexOf("WebGL")!==-1)V0=parseFloat(/^WebGL (\d)/.exec(o)[1]),r=V0>=1;else if(o.indexOf("OpenGL ES")!==-1)V0=parseFloat(/^OpenGL ES (\d)/.exec(o)[1]),r=V0>=2;let q0=null,L0={},n0=J.getParameter(J.SCISSOR_BOX),o0=J.getParameter(J.VIEWPORT),K0=new L8().fromArray(n0),M0=new L8().fromArray(o0);function c0(p,O0,U0,G0){let v0=new Uint8Array(4),_0=J.createTexture();J.bindTexture(p,_0),J.texParameteri(p,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(p,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let Q8=0;Q8<U0;Q8++)if(p===J.TEXTURE_3D||p===J.TEXTURE_2D_ARRAY)J.texImage3D(O0,0,J.RGBA,1,1,G0,0,J.RGBA,J.UNSIGNED_BYTE,v0);else J.texImage2D(O0+Q8,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,v0);return _0}let h0={};h0[J.TEXTURE_2D]=c0(J.TEXTURE_2D,J.TEXTURE_2D,1),h0[J.TEXTURE_CUBE_MAP]=c0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),h0[J.TEXTURE_2D_ARRAY]=c0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),h0[J.TEXTURE_3D]=c0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),X.setClear(1),K.setClear(0),A0(J.DEPTH_TEST),X.setFunc(3),u0(!1),R0(1),A0(J.CULL_FACE),x0(0);function A0(p){if(q[p]!==!0)J.enable(p),q[p]=!0}function i0(p){if(q[p]!==!1)J.disable(p),q[p]=!1}function W8(p,O0){if(G[p]!==O0){if(J.bindFramebuffer(p,O0),G[p]=O0,p===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=O0;if(p===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=O0;return!0}return!1}function a0(p,O0){let U0=D,G0=!1;if(p){if(U0=V.get(O0),U0===void 0)U0=[],V.set(O0,U0);let v0=p.textures;if(U0.length!==v0.length||U0[0]!==J.COLOR_ATTACHMENT0){for(let _0=0,Q8=v0.length;_0<Q8;_0++)U0[_0]=J.COLOR_ATTACHMENT0+_0;U0.length=v0.length,G0=!0}}else if(U0[0]!==J.BACK)U0[0]=J.BACK,G0=!0;if(G0)J.drawBuffers(U0)}function D0(p){if(O!==p)return J.useProgram(p),O=p,!0;return!1}let P0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};P0[103]=J.MIN,P0[104]=J.MAX;let y={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function x0(p,O0,U0,G0,v0,_0,Q8,w8,p8,E8){if(p===0){if(R===!0)i0(J.BLEND),R=!1;return}if(R===!1)A0(J.BLEND),R=!0;if(p!==5){if(p!==N||E8!==M){if(F!==100||B!==100)J.blendEquation(J.FUNC_ADD),F=100,B=100;if(E8)switch(p){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}else switch(p){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",p);break}C=null,E=null,S=null,_=null,P.set(0,0,0),v=0,N=p,M=E8}return}if(v0=v0||O0,_0=_0||U0,Q8=Q8||G0,O0!==F||v0!==B)J.blendEquationSeparate(P0[O0],P0[v0]),F=O0,B=v0;if(U0!==C||G0!==E||_0!==S||Q8!==_)J.blendFuncSeparate(y[U0],y[G0],y[_0],y[Q8]),C=U0,E=G0,S=_0,_=Q8;if(w8.equals(P)===!1||p8!==v)J.blendColor(w8.r,w8.g,w8.b,p8),P.copy(w8),v=p8;N=p,M=!1}function z0(p,O0){p.side===2?i0(J.CULL_FACE):A0(J.CULL_FACE);let U0=p.side===1;if(O0)U0=!U0;u0(U0),p.blending===1&&p.transparent===!1?x0(0):x0(p.blending,p.blendEquation,p.blendSrc,p.blendDst,p.blendEquationAlpha,p.blendSrcAlpha,p.blendDstAlpha,p.blendColor,p.blendAlpha,p.premultipliedAlpha),X.setFunc(p.depthFunc),X.setTest(p.depthTest),X.setMask(p.depthWrite),Y.setMask(p.colorWrite);let G0=p.stencilWrite;if(K.setTest(G0),G0)K.setMask(p.stencilWriteMask),K.setFunc(p.stencilFunc,p.stencilRef,p.stencilFuncMask),K.setOp(p.stencilFail,p.stencilZFail,p.stencilZPass);H0(p.polygonOffset,p.polygonOffsetFactor,p.polygonOffsetUnits),p.alphaToCoverage===!0?A0(J.SAMPLE_ALPHA_TO_COVERAGE):i0(J.SAMPLE_ALPHA_TO_COVERAGE)}function u0(p){if(z!==p){if(p)J.frontFace(J.CW);else J.frontFace(J.CCW);z=p}}function R0(p){if(p!==0){if(A0(J.CULL_FACE),p!==T)if(p===1)J.cullFace(J.BACK);else if(p===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else i0(J.CULL_FACE);T=p}function Q0(p){if(p!==f){if(r)J.lineWidth(p);f=p}}function H0(p,O0,U0){if(p){if(A0(J.POLYGON_OFFSET_FILL),h!==O0||l!==U0)J.polygonOffset(O0,U0),h=O0,l=U0}else i0(J.POLYGON_OFFSET_FILL)}function Y0(p){if(p)A0(J.SCISSOR_TEST);else i0(J.SCISSOR_TEST)}function j(p){if(p===void 0)p=J.TEXTURE0+c-1;if(q0!==p)J.activeTexture(p),q0=p}function L(p,O0,U0){if(U0===void 0)if(q0===null)U0=J.TEXTURE0+c-1;else U0=q0;let G0=L0[U0];if(G0===void 0)G0={type:void 0,texture:void 0},L0[U0]=G0;if(G0.type!==p||G0.texture!==O0){if(q0!==U0)J.activeTexture(U0),q0=U0;J.bindTexture(p,O0||h0[p]),G0.type=p,G0.texture=O0}}function m(){let p=L0[q0];if(p!==void 0&&p.type!==void 0)J.bindTexture(p.type,null),p.type=void 0,p.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function Z0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function J0(){try{J.texSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function g0(){try{J.texSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function w0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function I0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function e0(){try{J.texStorage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function B0(){try{J.texStorage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function p0(){try{J.texImage2D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function K8(){try{J.texImage3D.apply(J,arguments)}catch(p){console.error("THREE.WebGLState:",p)}}function r0(p){if(K0.equals(p)===!1)J.scissor(p.x,p.y,p.z,p.w),K0.copy(p)}function b0(p){if(M0.equals(p)===!1)J.viewport(p.x,p.y,p.z,p.w),M0.copy(p)}function $8(p,O0){let U0=U.get(O0);if(U0===void 0)U0=new WeakMap,U.set(O0,U0);let G0=U0.get(p);if(G0===void 0)G0=J.getUniformBlockIndex(O0,p.name),U0.set(p,G0)}function q8(p,O0){let G0=U.get(O0).get(p);if(H.get(O0)!==G0)J.uniformBlockBinding(O0,G0,p.__bindingPointIndex),H.set(O0,G0)}function k8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),X.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),q={},q0=null,L0={},G={},V=new WeakMap,D=[],O=null,R=!1,N=null,F=null,C=null,E=null,B=null,S=null,_=null,P=new X0(0,0,0),v=0,M=!1,z=null,T=null,f=null,h=null,l=null,K0.set(0,0,J.canvas.width,J.canvas.height),M0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),X.reset(),K.reset()}return{buffers:{color:Y,depth:X,stencil:K},enable:A0,disable:i0,bindFramebuffer:W8,drawBuffers:a0,useProgram:D0,setBlending:x0,setMaterial:z0,setFlipSided:u0,setCullFace:R0,setLineWidth:Q0,setPolygonOffset:H0,setScissorTest:Y0,activeTexture:j,bindTexture:L,unbindTexture:m,compressedTexImage2D:e,compressedTexImage3D:Z0,texImage2D:p0,texImage3D:K8,updateUBOMapping:$8,uniformBlockBinding:q8,texStorage2D:e0,texStorage3D:B0,texSubImage2D:J0,texSubImage3D:g0,compressedTexSubImage2D:w0,compressedTexSubImage3D:I0,scissor:r0,viewport:b0,reset:k8}}function B$(J,Z,Q,$){let W=Aq($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function Aq(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function Iq(J,Z,Q,$,W,Y,X){let K=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new $0,q=new WeakMap,G,V=new WeakMap,D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(j){}function O(j,L){return D?new OffscreenCanvas(j,L):DJ("canvas")}function R(j,L,m){let e=1,Z0=Y0(j);if(Z0.width>m||Z0.height>m)e=m/Math.max(Z0.width,Z0.height);if(e<1)if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&j instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&j instanceof ImageBitmap||typeof VideoFrame<"u"&&j instanceof VideoFrame){let J0=Math.floor(e*Z0.width),g0=Math.floor(e*Z0.height);if(G===void 0)G=O(J0,g0);let w0=L?O(J0,g0):G;return w0.width=J0,w0.height=g0,w0.getContext("2d").drawImage(j,0,0,J0,g0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z0.width+"x"+Z0.height+") to ("+J0+"x"+g0+")."),w0}else{if("data"in j)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z0.width+"x"+Z0.height+").");return j}return j}function N(j){return j.generateMipmaps}function F(j){J.generateMipmap(j)}function C(j){if(j.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(j.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function E(j,L,m,e,Z0=!1){if(j!==null){if(J[j]!==void 0)return J[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let J0=L;if(L===J.RED){if(m===J.FLOAT)J0=J.R32F;if(m===J.HALF_FLOAT)J0=J.R16F;if(m===J.UNSIGNED_BYTE)J0=J.R8}if(L===J.RED_INTEGER){if(m===J.UNSIGNED_BYTE)J0=J.R8UI;if(m===J.UNSIGNED_SHORT)J0=J.R16UI;if(m===J.UNSIGNED_INT)J0=J.R32UI;if(m===J.BYTE)J0=J.R8I;if(m===J.SHORT)J0=J.R16I;if(m===J.INT)J0=J.R32I}if(L===J.RG){if(m===J.FLOAT)J0=J.RG32F;if(m===J.HALF_FLOAT)J0=J.RG16F;if(m===J.UNSIGNED_BYTE)J0=J.RG8}if(L===J.RG_INTEGER){if(m===J.UNSIGNED_BYTE)J0=J.RG8UI;if(m===J.UNSIGNED_SHORT)J0=J.RG16UI;if(m===J.UNSIGNED_INT)J0=J.RG32UI;if(m===J.BYTE)J0=J.RG8I;if(m===J.SHORT)J0=J.RG16I;if(m===J.INT)J0=J.RG32I}if(L===J.RGB_INTEGER){if(m===J.UNSIGNED_BYTE)J0=J.RGB8UI;if(m===J.UNSIGNED_SHORT)J0=J.RGB16UI;if(m===J.UNSIGNED_INT)J0=J.RGB32UI;if(m===J.BYTE)J0=J.RGB8I;if(m===J.SHORT)J0=J.RGB16I;if(m===J.INT)J0=J.RGB32I}if(L===J.RGBA_INTEGER){if(m===J.UNSIGNED_BYTE)J0=J.RGBA8UI;if(m===J.UNSIGNED_SHORT)J0=J.RGBA16UI;if(m===J.UNSIGNED_INT)J0=J.RGBA32UI;if(m===J.BYTE)J0=J.RGBA8I;if(m===J.SHORT)J0=J.RGBA16I;if(m===J.INT)J0=J.RGBA32I}if(L===J.RGB){if(m===J.UNSIGNED_INT_5_9_9_9_REV)J0=J.RGB9_E5}if(L===J.RGBA){let g0=Z0?"linear":N8.getTransfer(e);if(m===J.FLOAT)J0=J.RGBA32F;if(m===J.HALF_FLOAT)J0=J.RGBA16F;if(m===J.UNSIGNED_BYTE)J0=g0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(m===J.UNSIGNED_SHORT_4_4_4_4)J0=J.RGBA4;if(m===J.UNSIGNED_SHORT_5_5_5_1)J0=J.RGB5_A1}if(J0===J.R16F||J0===J.R32F||J0===J.RG16F||J0===J.RG32F||J0===J.RGBA16F||J0===J.RGBA32F)Z.get("EXT_color_buffer_float");return J0}function B(j,L){let m;if(j){if(L===null||L===1014||L===1020)m=J.DEPTH24_STENCIL8;else if(L===1015)m=J.DEPTH32F_STENCIL8;else if(L===1012)m=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(L===null||L===1014||L===1020)m=J.DEPTH_COMPONENT24;else if(L===1015)m=J.DEPTH_COMPONENT32F;else if(L===1012)m=J.DEPTH_COMPONENT16;return m}function S(j,L){if(N(j)===!0||j.isFramebufferTexture&&j.minFilter!==1003&&j.minFilter!==1006)return Math.log2(Math.max(L.width,L.height))+1;else if(j.mipmaps!==void 0&&j.mipmaps.length>0)return j.mipmaps.length;else if(j.isCompressedTexture&&Array.isArray(j.image))return L.mipmaps.length;else return 1}function _(j){let L=j.target;if(L.removeEventListener("dispose",_),v(L),L.isVideoTexture)q.delete(L)}function P(j){let L=j.target;L.removeEventListener("dispose",P),z(L)}function v(j){let L=$.get(j);if(L.__webglInit===void 0)return;let m=j.source,e=V.get(m);if(e){let Z0=e[L.__cacheKey];if(Z0.usedTimes--,Z0.usedTimes===0)M(j);if(Object.keys(e).length===0)V.delete(m)}$.remove(j)}function M(j){let L=$.get(j);J.deleteTexture(L.__webglTexture);let m=j.source,e=V.get(m);delete e[L.__cacheKey],X.memory.textures--}function z(j){let L=$.get(j);if(j.depthTexture)j.depthTexture.dispose(),$.remove(j.depthTexture);if(j.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(L.__webglFramebuffer[e]))for(let Z0=0;Z0<L.__webglFramebuffer[e].length;Z0++)J.deleteFramebuffer(L.__webglFramebuffer[e][Z0]);else J.deleteFramebuffer(L.__webglFramebuffer[e]);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer[e])}else{if(Array.isArray(L.__webglFramebuffer))for(let e=0;e<L.__webglFramebuffer.length;e++)J.deleteFramebuffer(L.__webglFramebuffer[e]);else J.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer)J.deleteRenderbuffer(L.__webglDepthbuffer);if(L.__webglMultisampledFramebuffer)J.deleteFramebuffer(L.__webglMultisampledFramebuffer);if(L.__webglColorRenderbuffer){for(let e=0;e<L.__webglColorRenderbuffer.length;e++)if(L.__webglColorRenderbuffer[e])J.deleteRenderbuffer(L.__webglColorRenderbuffer[e])}if(L.__webglDepthRenderbuffer)J.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let m=j.textures;for(let e=0,Z0=m.length;e<Z0;e++){let J0=$.get(m[e]);if(J0.__webglTexture)J.deleteTexture(J0.__webglTexture),X.memory.textures--;$.remove(m[e])}$.remove(j)}let T=0;function f(){T=0}function h(){let j=T;if(j>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+W.maxTextures);return T+=1,j}function l(j){let L=[];return L.push(j.wrapS),L.push(j.wrapT),L.push(j.wrapR||0),L.push(j.magFilter),L.push(j.minFilter),L.push(j.anisotropy),L.push(j.internalFormat),L.push(j.format),L.push(j.type),L.push(j.generateMipmaps),L.push(j.premultiplyAlpha),L.push(j.flipY),L.push(j.unpackAlignment),L.push(j.colorSpace),L.join()}function c(j,L){let m=$.get(j);if(j.isVideoTexture)Q0(j);if(j.isRenderTargetTexture===!1&&j.version>0&&m.__version!==j.version){let e=j.image;if(e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{M0(m,j,L);return}}Q.bindTexture(J.TEXTURE_2D,m.__webglTexture,J.TEXTURE0+L)}function r(j,L){let m=$.get(j);if(j.version>0&&m.__version!==j.version){M0(m,j,L);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,m.__webglTexture,J.TEXTURE0+L)}function V0(j,L){let m=$.get(j);if(j.version>0&&m.__version!==j.version){M0(m,j,L);return}Q.bindTexture(J.TEXTURE_3D,m.__webglTexture,J.TEXTURE0+L)}function o(j,L){let m=$.get(j);if(j.version>0&&m.__version!==j.version){c0(m,j,L);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,m.__webglTexture,J.TEXTURE0+L)}let q0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},L0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},n0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function o0(j,L){if(L.type===1015&&Z.has("OES_texture_float_linear")===!1&&(L.magFilter===1006||L.magFilter===1007||L.magFilter===1005||L.magFilter===1008||L.minFilter===1006||L.minFilter===1007||L.minFilter===1005||L.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(j,J.TEXTURE_WRAP_S,q0[L.wrapS]),J.texParameteri(j,J.TEXTURE_WRAP_T,q0[L.wrapT]),j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texParameteri(j,J.TEXTURE_WRAP_R,q0[L.wrapR]);if(J.texParameteri(j,J.TEXTURE_MAG_FILTER,L0[L.magFilter]),J.texParameteri(j,J.TEXTURE_MIN_FILTER,L0[L.minFilter]),L.compareFunction)J.texParameteri(j,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(j,J.TEXTURE_COMPARE_FUNC,n0[L.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===1003)return;if(L.minFilter!==1005&&L.minFilter!==1008)return;if(L.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||$.get(L).__currentAnisotropy){let m=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(j,m.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,W.getMaxAnisotropy())),$.get(L).__currentAnisotropy=L.anisotropy}}}function K0(j,L){let m=!1;if(j.__webglInit===void 0)j.__webglInit=!0,L.addEventListener("dispose",_);let e=L.source,Z0=V.get(e);if(Z0===void 0)Z0={},V.set(e,Z0);let J0=l(L);if(J0!==j.__cacheKey){if(Z0[J0]===void 0)Z0[J0]={texture:J.createTexture(),usedTimes:0},X.memory.textures++,m=!0;Z0[J0].usedTimes++;let g0=Z0[j.__cacheKey];if(g0!==void 0){if(Z0[j.__cacheKey].usedTimes--,g0.usedTimes===0)M(L)}j.__cacheKey=J0,j.__webglTexture=Z0[J0].texture}return m}function M0(j,L,m){let e=J.TEXTURE_2D;if(L.isDataArrayTexture||L.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(L.isData3DTexture)e=J.TEXTURE_3D;let Z0=K0(j,L),J0=L.source;Q.bindTexture(e,j.__webglTexture,J.TEXTURE0+m);let g0=$.get(J0);if(J0.version!==g0.__version||Z0===!0){Q.activeTexture(J.TEXTURE0+m);let w0=N8.getPrimaries(N8.workingColorSpace),I0=L.colorSpace===""?null:N8.getPrimaries(L.colorSpace),e0=L.colorSpace===""||w0===I0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e0);let B0=R(L.image,!1,W.maxTextureSize);B0=H0(L,B0);let p0=Y.convert(L.format,L.colorSpace),K8=Y.convert(L.type),r0=E(L.internalFormat,p0,K8,L.colorSpace,L.isVideoTexture);o0(e,L);let b0,$8=L.mipmaps,q8=L.isVideoTexture!==!0,k8=g0.__version===void 0||Z0===!0,p=J0.dataReady,O0=S(L,B0);if(L.isDepthTexture){if(r0=B(L.format===1027,L.type),k8)if(q8)Q.texStorage2D(J.TEXTURE_2D,1,r0,B0.width,B0.height);else Q.texImage2D(J.TEXTURE_2D,0,r0,B0.width,B0.height,0,p0,K8,null)}else if(L.isDataTexture)if($8.length>0){if(q8&&k8)Q.texStorage2D(J.TEXTURE_2D,O0,r0,$8[0].width,$8[0].height);for(let U0=0,G0=$8.length;U0<G0;U0++)if(b0=$8[U0],q8){if(p)Q.texSubImage2D(J.TEXTURE_2D,U0,0,0,b0.width,b0.height,p0,K8,b0.data)}else Q.texImage2D(J.TEXTURE_2D,U0,r0,b0.width,b0.height,0,p0,K8,b0.data);L.generateMipmaps=!1}else if(q8){if(k8)Q.texStorage2D(J.TEXTURE_2D,O0,r0,B0.width,B0.height);if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,B0.width,B0.height,p0,K8,B0.data)}else Q.texImage2D(J.TEXTURE_2D,0,r0,B0.width,B0.height,0,p0,K8,B0.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){if(q8&&k8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,O0,r0,$8[0].width,$8[0].height,B0.depth);for(let U0=0,G0=$8.length;U0<G0;U0++)if(b0=$8[U0],L.format!==1023)if(p0!==null)if(q8){if(p)if(L.layerUpdates.size>0){let v0=B$(b0.width,b0.height,L.format,L.type);for(let _0 of L.layerUpdates){let Q8=b0.data.subarray(_0*v0/b0.data.BYTES_PER_ELEMENT,(_0+1)*v0/b0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,_0,b0.width,b0.height,1,p0,Q8)}L.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,0,b0.width,b0.height,B0.depth,p0,b0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,U0,r0,b0.width,b0.height,B0.depth,0,b0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q8){if(p)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,U0,0,0,0,b0.width,b0.height,B0.depth,p0,K8,b0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,U0,r0,b0.width,b0.height,B0.depth,0,p0,K8,b0.data)}else{if(q8&&k8)Q.texStorage2D(J.TEXTURE_2D,O0,r0,$8[0].width,$8[0].height);for(let U0=0,G0=$8.length;U0<G0;U0++)if(b0=$8[U0],L.format!==1023)if(p0!==null)if(q8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_2D,U0,0,0,b0.width,b0.height,p0,b0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,U0,r0,b0.width,b0.height,0,b0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q8){if(p)Q.texSubImage2D(J.TEXTURE_2D,U0,0,0,b0.width,b0.height,p0,K8,b0.data)}else Q.texImage2D(J.TEXTURE_2D,U0,r0,b0.width,b0.height,0,p0,K8,b0.data)}else if(L.isDataArrayTexture)if(q8){if(k8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,O0,r0,B0.width,B0.height,B0.depth);if(p)if(L.layerUpdates.size>0){let U0=B$(B0.width,B0.height,L.format,L.type);for(let G0 of L.layerUpdates){let v0=B0.data.subarray(G0*U0/B0.data.BYTES_PER_ELEMENT,(G0+1)*U0/B0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,G0,B0.width,B0.height,1,p0,K8,v0)}L.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,B0.width,B0.height,B0.depth,p0,K8,B0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,r0,B0.width,B0.height,B0.depth,0,p0,K8,B0.data);else if(L.isData3DTexture)if(q8){if(k8)Q.texStorage3D(J.TEXTURE_3D,O0,r0,B0.width,B0.height,B0.depth);if(p)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,B0.width,B0.height,B0.depth,p0,K8,B0.data)}else Q.texImage3D(J.TEXTURE_3D,0,r0,B0.width,B0.height,B0.depth,0,p0,K8,B0.data);else if(L.isFramebufferTexture){if(k8)if(q8)Q.texStorage2D(J.TEXTURE_2D,O0,r0,B0.width,B0.height);else{let{width:U0,height:G0}=B0;for(let v0=0;v0<O0;v0++)Q.texImage2D(J.TEXTURE_2D,v0,r0,U0,G0,0,p0,K8,null),U0>>=1,G0>>=1}}else if($8.length>0){if(q8&&k8){let U0=Y0($8[0]);Q.texStorage2D(J.TEXTURE_2D,O0,r0,U0.width,U0.height)}for(let U0=0,G0=$8.length;U0<G0;U0++)if(b0=$8[U0],q8){if(p)Q.texSubImage2D(J.TEXTURE_2D,U0,0,0,p0,K8,b0)}else Q.texImage2D(J.TEXTURE_2D,U0,r0,p0,K8,b0);L.generateMipmaps=!1}else if(q8){if(k8){let U0=Y0(B0);Q.texStorage2D(J.TEXTURE_2D,O0,r0,U0.width,U0.height)}if(p)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,p0,K8,B0)}else Q.texImage2D(J.TEXTURE_2D,0,r0,p0,K8,B0);if(N(L))F(e);if(g0.__version=J0.version,L.onUpdate)L.onUpdate(L)}j.__version=L.version}function c0(j,L,m){if(L.image.length!==6)return;let e=K0(j,L),Z0=L.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,j.__webglTexture,J.TEXTURE0+m);let J0=$.get(Z0);if(Z0.version!==J0.__version||e===!0){Q.activeTexture(J.TEXTURE0+m);let g0=N8.getPrimaries(N8.workingColorSpace),w0=L.colorSpace===""?null:N8.getPrimaries(L.colorSpace),I0=L.colorSpace===""||g0===w0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,L.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,L.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,I0);let e0=L.isCompressedTexture||L.image[0].isCompressedTexture,B0=L.image[0]&&L.image[0].isDataTexture,p0=[];for(let G0=0;G0<6;G0++){if(!e0&&!B0)p0[G0]=R(L.image[G0],!0,W.maxCubemapSize);else p0[G0]=B0?L.image[G0].image:L.image[G0];p0[G0]=H0(L,p0[G0])}let K8=p0[0],r0=Y.convert(L.format,L.colorSpace),b0=Y.convert(L.type),$8=E(L.internalFormat,r0,b0,L.colorSpace),q8=L.isVideoTexture!==!0,k8=J0.__version===void 0||e===!0,p=Z0.dataReady,O0=S(L,K8);o0(J.TEXTURE_CUBE_MAP,L);let U0;if(e0){if(q8&&k8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,O0,$8,K8.width,K8.height);for(let G0=0;G0<6;G0++){U0=p0[G0].mipmaps;for(let v0=0;v0<U0.length;v0++){let _0=U0[v0];if(L.format!==1023)if(r0!==null)if(q8){if(p)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,0,0,_0.width,_0.height,r0,_0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,$8,_0.width,_0.height,0,_0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(q8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,0,0,_0.width,_0.height,r0,b0,_0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0,$8,_0.width,_0.height,0,r0,b0,_0.data)}}}else{if(U0=L.mipmaps,q8&&k8){if(U0.length>0)O0++;let G0=Y0(p0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,O0,$8,G0.width,G0.height)}for(let G0=0;G0<6;G0++)if(B0){if(q8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,p0[G0].width,p0[G0].height,r0,b0,p0[G0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,$8,p0[G0].width,p0[G0].height,0,r0,b0,p0[G0].data);for(let v0=0;v0<U0.length;v0++){let Q8=U0[v0].image[G0].image;if(q8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,0,0,Q8.width,Q8.height,r0,b0,Q8.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,$8,Q8.width,Q8.height,0,r0,b0,Q8.data)}}else{if(q8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,0,0,r0,b0,p0[G0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,0,$8,r0,b0,p0[G0]);for(let v0=0;v0<U0.length;v0++){let _0=U0[v0];if(q8){if(p)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,0,0,r0,b0,_0.image[G0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+G0,v0+1,$8,r0,b0,_0.image[G0])}}}if(N(L))F(J.TEXTURE_CUBE_MAP);if(J0.__version=Z0.version,L.onUpdate)L.onUpdate(L)}j.__version=L.version}function h0(j,L,m,e,Z0,J0){let g0=Y.convert(m.format,m.colorSpace),w0=Y.convert(m.type),I0=E(m.internalFormat,g0,w0,m.colorSpace),e0=$.get(L),B0=$.get(m);if(B0.__renderTarget=L,!e0.__hasExternalTextures){let p0=Math.max(1,L.width>>J0),K8=Math.max(1,L.height>>J0);if(Z0===J.TEXTURE_3D||Z0===J.TEXTURE_2D_ARRAY)Q.texImage3D(Z0,J0,I0,p0,K8,L.depth,0,g0,w0,null);else Q.texImage2D(Z0,J0,I0,p0,K8,0,g0,w0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,j),R0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,Z0,B0.__webglTexture,0,u0(L));else if(Z0===J.TEXTURE_2D||Z0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Z0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,Z0,B0.__webglTexture,J0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function A0(j,L,m){if(J.bindRenderbuffer(J.RENDERBUFFER,j),L.depthBuffer){let e=L.depthTexture,Z0=e&&e.isDepthTexture?e.type:null,J0=B(L.stencilBuffer,Z0),g0=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,w0=u0(L);if(R0(L))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,w0,J0,L.width,L.height);else if(m)J.renderbufferStorageMultisample(J.RENDERBUFFER,w0,J0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,J0,L.width,L.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,g0,J.RENDERBUFFER,j)}else{let e=L.textures;for(let Z0=0;Z0<e.length;Z0++){let J0=e[Z0],g0=Y.convert(J0.format,J0.colorSpace),w0=Y.convert(J0.type),I0=E(J0.internalFormat,g0,w0,J0.colorSpace),e0=u0(L);if(m&&R0(L)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,e0,I0,L.width,L.height);else if(R0(L))K.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,e0,I0,L.width,L.height);else J.renderbufferStorage(J.RENDERBUFFER,I0,L.width,L.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function i0(j,L){if(L&&L.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,j),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e=$.get(L.depthTexture);if(e.__renderTarget=L,!e.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0;c(L.depthTexture,0);let Z0=e.__webglTexture,J0=u0(L);if(L.depthTexture.format===1026)if(R0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Z0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Z0,0);else if(L.depthTexture.format===1027)if(R0(L))K.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Z0,0,J0);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Z0,0);else throw Error("Unknown depthTexture format")}function W8(j){let L=$.get(j),m=j.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==j.depthTexture){let e=j.depthTexture;if(L.__depthDisposeCallback)L.__depthDisposeCallback();if(e){let Z0=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,e.removeEventListener("dispose",Z0)};e.addEventListener("dispose",Z0),L.__depthDisposeCallback=Z0}L.__boundDepthTexture=e}if(j.depthTexture&&!L.__autoAllocateDepthBuffer){if(m)throw Error("target.depthTexture not supported in Cube render targets");i0(L.__webglFramebuffer,j)}else if(m){L.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(Q.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer[e]),L.__webglDepthbuffer[e]===void 0)L.__webglDepthbuffer[e]=J.createRenderbuffer(),A0(L.__webglDepthbuffer[e],j,!1);else{let Z0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,J0=L.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,J0),J.framebufferRenderbuffer(J.FRAMEBUFFER,Z0,J.RENDERBUFFER,J0)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=J.createRenderbuffer(),A0(L.__webglDepthbuffer,j,!1);else{let e=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Z0=L.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Z0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Z0)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function a0(j,L,m){let e=$.get(j);if(L!==void 0)h0(e.__webglFramebuffer,j,j.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(m!==void 0)W8(j)}function D0(j){let L=j.texture,m=$.get(j),e=$.get(L);j.addEventListener("dispose",P);let Z0=j.textures,J0=j.isWebGLCubeRenderTarget===!0,g0=Z0.length>1;if(!g0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=L.version,X.memory.textures++}if(J0){m.__webglFramebuffer=[];for(let w0=0;w0<6;w0++)if(L.mipmaps&&L.mipmaps.length>0){m.__webglFramebuffer[w0]=[];for(let I0=0;I0<L.mipmaps.length;I0++)m.__webglFramebuffer[w0][I0]=J.createFramebuffer()}else m.__webglFramebuffer[w0]=J.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){m.__webglFramebuffer=[];for(let w0=0;w0<L.mipmaps.length;w0++)m.__webglFramebuffer[w0]=J.createFramebuffer()}else m.__webglFramebuffer=J.createFramebuffer();if(g0)for(let w0=0,I0=Z0.length;w0<I0;w0++){let e0=$.get(Z0[w0]);if(e0.__webglTexture===void 0)e0.__webglTexture=J.createTexture(),X.memory.textures++}if(j.samples>0&&R0(j)===!1){m.__webglMultisampledFramebuffer=J.createFramebuffer(),m.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,m.__webglMultisampledFramebuffer);for(let w0=0;w0<Z0.length;w0++){let I0=Z0[w0];m.__webglColorRenderbuffer[w0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,m.__webglColorRenderbuffer[w0]);let e0=Y.convert(I0.format,I0.colorSpace),B0=Y.convert(I0.type),p0=E(I0.internalFormat,e0,B0,I0.colorSpace,j.isXRRenderTarget===!0),K8=u0(j);J.renderbufferStorageMultisample(J.RENDERBUFFER,K8,p0,j.width,j.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+w0,J.RENDERBUFFER,m.__webglColorRenderbuffer[w0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),j.depthBuffer)m.__webglDepthRenderbuffer=J.createRenderbuffer(),A0(m.__webglDepthRenderbuffer,j,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(J0){Q.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),o0(J.TEXTURE_CUBE_MAP,L);for(let w0=0;w0<6;w0++)if(L.mipmaps&&L.mipmaps.length>0)for(let I0=0;I0<L.mipmaps.length;I0++)h0(m.__webglFramebuffer[w0][I0],j,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+w0,I0);else h0(m.__webglFramebuffer[w0],j,L,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+w0,0);if(N(L))F(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(g0){for(let w0=0,I0=Z0.length;w0<I0;w0++){let e0=Z0[w0],B0=$.get(e0);if(Q.bindTexture(J.TEXTURE_2D,B0.__webglTexture),o0(J.TEXTURE_2D,e0),h0(m.__webglFramebuffer,j,e0,J.COLOR_ATTACHMENT0+w0,J.TEXTURE_2D,0),N(e0))F(J.TEXTURE_2D)}Q.unbindTexture()}else{let w0=J.TEXTURE_2D;if(j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)w0=j.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(w0,e.__webglTexture),o0(w0,L),L.mipmaps&&L.mipmaps.length>0)for(let I0=0;I0<L.mipmaps.length;I0++)h0(m.__webglFramebuffer[I0],j,L,J.COLOR_ATTACHMENT0,w0,I0);else h0(m.__webglFramebuffer,j,L,J.COLOR_ATTACHMENT0,w0,0);if(N(L))F(w0);Q.unbindTexture()}if(j.depthBuffer)W8(j)}function P0(j){let L=j.textures;for(let m=0,e=L.length;m<e;m++){let Z0=L[m];if(N(Z0)){let J0=C(j),g0=$.get(Z0).__webglTexture;Q.bindTexture(J0,g0),F(J0),Q.unbindTexture()}}}let y=[],x0=[];function z0(j){if(j.samples>0){if(R0(j)===!1){let{textures:L,width:m,height:e}=j,Z0=J.COLOR_BUFFER_BIT,J0=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,g0=$.get(j),w0=L.length>1;if(w0)for(let I0=0;I0<L.length;I0++)Q.bindFramebuffer(J.FRAMEBUFFER,g0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,g0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,g0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,g0.__webglFramebuffer);for(let I0=0;I0<L.length;I0++){if(j.resolveDepthBuffer){if(j.depthBuffer)Z0|=J.DEPTH_BUFFER_BIT;if(j.stencilBuffer&&j.resolveStencilBuffer)Z0|=J.STENCIL_BUFFER_BIT}if(w0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,g0.__webglColorRenderbuffer[I0]);let e0=$.get(L[I0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,e0,0)}if(J.blitFramebuffer(0,0,m,e,0,0,m,e,Z0,J.NEAREST),H===!0){if(y.length=0,x0.length=0,y.push(J.COLOR_ATTACHMENT0+I0),j.depthBuffer&&j.resolveDepthBuffer===!1)y.push(J0),x0.push(J0),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,x0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,y)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),w0)for(let I0=0;I0<L.length;I0++){Q.bindFramebuffer(J.FRAMEBUFFER,g0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.RENDERBUFFER,g0.__webglColorRenderbuffer[I0]);let e0=$.get(L[I0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,g0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+I0,J.TEXTURE_2D,e0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,g0.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&H){let L=j.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[L])}}}function u0(j){return Math.min(W.maxSamples,j.samples)}function R0(j){let L=$.get(j);return j.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Q0(j){let L=X.render.frame;if(q.get(j)!==L)q.set(j,L),j.update()}function H0(j,L){let{colorSpace:m,format:e,type:Z0}=j;if(j.isCompressedTexture===!0||j.isVideoTexture===!0)return L;if(m!=="srgb-linear"&&m!=="")if(N8.getTransfer(m)==="srgb"){if(e!==1023||Z0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",m);return L}function Y0(j){if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement)U.width=j.naturalWidth||j.width,U.height=j.naturalHeight||j.height;else if(typeof VideoFrame<"u"&&j instanceof VideoFrame)U.width=j.displayWidth,U.height=j.displayHeight;else U.width=j.width,U.height=j.height;return U}this.allocateTextureUnit=h,this.resetTextureUnits=f,this.setTexture2D=c,this.setTexture2DArray=r,this.setTexture3D=V0,this.setTextureCube=o,this.rebindTextures=a0,this.setupRenderTarget=D0,this.updateRenderTargetMipmap=P0,this.updateMultisampleRenderTarget=z0,this.setupDepthRenderbuffer=W8,this.setupFrameBufferTexture=h0,this.useMultisampledRTT=R0}function kq(J,Z){function Q($,W=""){let Y,X=N8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(X==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return X==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return X==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return X==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class EW extends H5{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class S0 extends I8{constructor(){super();this.isGroup=!0,this.type="Group"}}var wq={type:"move"};class FJ{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new S0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new S0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new S0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,X=this._targetRay,K=this._grip,H=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let O of J.hand.values()){let R=Z.getJointPose(O,Q),N=this._getHandJoint(H,O);if(R!==null)N.matrix.fromArray(R.transform.matrix),N.matrix.decompose(N.position,N.rotation,N.scale),N.matrixWorldNeedsUpdate=!0,N.jointRadius=R.radius;N.visible=R!==null}let U=H.joints["index-finger-tip"],q=H.joints["thumb-tip"],G=U.position.distanceTo(q.position),V=0.02,D=0.005;if(H.inputState.pinching&&G>V+D)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&G<=V-D)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1}}if(X!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(X.matrix.fromArray($.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,$.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy($.linearVelocity);else X.hasLinearVelocity=!1;if($.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy($.angularVelocity);else X.hasAngularVelocity=!1;this.dispatchEvent(wq)}}}if(X!==null)X.visible=$!==null;if(K!==null)K.visible=W!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new S0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var Tq=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sq=`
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

}`;class OW{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new Q5,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new h8({vertexShader:Tq,fragmentShader:Sq,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new s(new E5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RW extends c6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,X="local-floor",K=1,H=null,U=null,q=null,G=null,V=null,D=null,O=new OW,R=Z.getContextAttributes(),N=null,F=null,C=[],E=[],B=new $0,S=null,_=new H5;_.viewport=new L8;let P=new H5;P.viewport=new L8;let v=[_,P],M=new EW,z=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K0){let M0=C[K0];if(M0===void 0)M0=new FJ,C[K0]=M0;return M0.getTargetRaySpace()},this.getControllerGrip=function(K0){let M0=C[K0];if(M0===void 0)M0=new FJ,C[K0]=M0;return M0.getGripSpace()},this.getHand=function(K0){let M0=C[K0];if(M0===void 0)M0=new FJ,C[K0]=M0;return M0.getHandSpace()};function f(K0){let M0=E.indexOf(K0.inputSource);if(M0===-1)return;let c0=C[M0];if(c0!==void 0)c0.update(K0.inputSource,K0.frame,H||Y),c0.dispatchEvent({type:K0.type,data:K0.inputSource})}function h(){$.removeEventListener("select",f),$.removeEventListener("selectstart",f),$.removeEventListener("selectend",f),$.removeEventListener("squeeze",f),$.removeEventListener("squeezestart",f),$.removeEventListener("squeezeend",f),$.removeEventListener("end",h),$.removeEventListener("inputsourceschange",l);for(let K0=0;K0<C.length;K0++){let M0=E[K0];if(M0===null)continue;E[K0]=null,C[K0].disconnect(M0)}z=null,T=null,O.reset(),J.setRenderTarget(N),V=null,G=null,q=null,$=null,F=null,o0.stop(),Q.isPresenting=!1,J.setPixelRatio(S),J.setSize(B.width,B.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K0){if(W=K0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K0){if(X=K0,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(K0){H=K0},this.getBaseLayer=function(){return G!==null?G:V},this.getBinding=function(){return q},this.getFrame=function(){return D},this.getSession=function(){return $},this.setSession=async function(K0){if($=K0,$!==null){if(N=J.getRenderTarget(),$.addEventListener("select",f),$.addEventListener("selectstart",f),$.addEventListener("selectend",f),$.addEventListener("squeeze",f),$.addEventListener("squeezestart",f),$.addEventListener("squeezeend",f),$.addEventListener("end",h),$.addEventListener("inputsourceschange",l),R.xrCompatible!==!0)await Z.makeXRCompatible();if(S=J.getPixelRatio(),J.getSize(B),$.renderState.layers===void 0){let M0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};V=new XRWebGLLayer($,Z,M0),$.updateRenderState({baseLayer:V}),J.setPixelRatio(1),J.setSize(V.framebufferWidth,V.framebufferHeight,!1),F=new $5(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let M0=null,c0=null,h0=null;if(R.depth)h0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,M0=R.stencil?1027:1026,c0=R.stencil?1020:1014;let A0={colorFormat:Z.RGBA8,depthFormat:h0,scaleFactor:W};q=new XRWebGLBinding($,Z),G=q.createProjectionLayer(A0),$.updateRenderState({layers:[G]}),J.setPixelRatio(1),J.setSize(G.textureWidth,G.textureHeight,!1),F=new $5(G.textureWidth,G.textureHeight,{format:1023,type:1009,depthTexture:new mZ(G.textureWidth,G.textureHeight,c0,void 0,void 0,void 0,void 0,void 0,void 0,M0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:G.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(K),H=null,Y=await $.requestReferenceSpace(X),o0.setContext($),o0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return O.getDepthTexture()};function l(K0){for(let M0=0;M0<K0.removed.length;M0++){let c0=K0.removed[M0],h0=E.indexOf(c0);if(h0>=0)E[h0]=null,C[h0].disconnect(c0)}for(let M0=0;M0<K0.added.length;M0++){let c0=K0.added[M0],h0=E.indexOf(c0);if(h0===-1){for(let i0=0;i0<C.length;i0++)if(i0>=E.length){E.push(c0),h0=i0;break}else if(E[i0]===null){E[i0]=c0,h0=i0;break}if(h0===-1)break}let A0=C[h0];if(A0)A0.connect(c0)}}let c=new A,r=new A;function V0(K0,M0,c0){c.setFromMatrixPosition(M0.matrixWorld),r.setFromMatrixPosition(c0.matrixWorld);let h0=c.distanceTo(r),A0=M0.projectionMatrix.elements,i0=c0.projectionMatrix.elements,W8=A0[14]/(A0[10]-1),a0=A0[14]/(A0[10]+1),D0=(A0[9]+1)/A0[5],P0=(A0[9]-1)/A0[5],y=(A0[8]-1)/A0[0],x0=(i0[8]+1)/i0[0],z0=W8*y,u0=W8*x0,R0=h0/(-y+x0),Q0=R0*-y;if(M0.matrixWorld.decompose(K0.position,K0.quaternion,K0.scale),K0.translateX(Q0),K0.translateZ(R0),K0.matrixWorld.compose(K0.position,K0.quaternion,K0.scale),K0.matrixWorldInverse.copy(K0.matrixWorld).invert(),A0[10]===-1)K0.projectionMatrix.copy(M0.projectionMatrix),K0.projectionMatrixInverse.copy(M0.projectionMatrixInverse);else{let H0=W8+R0,Y0=a0+R0,j=z0-Q0,L=u0+(h0-Q0),m=D0*a0/Y0*H0,e=P0*a0/Y0*H0;K0.projectionMatrix.makePerspective(j,L,m,e,H0,Y0),K0.projectionMatrixInverse.copy(K0.projectionMatrix).invert()}}function o(K0,M0){if(M0===null)K0.matrixWorld.copy(K0.matrix);else K0.matrixWorld.multiplyMatrices(M0.matrixWorld,K0.matrix);K0.matrixWorldInverse.copy(K0.matrixWorld).invert()}this.updateCamera=function(K0){if($===null)return;let{near:M0,far:c0}=K0;if(O.texture!==null){if(O.depthNear>0)M0=O.depthNear;if(O.depthFar>0)c0=O.depthFar}if(M.near=P.near=_.near=M0,M.far=P.far=_.far=c0,z!==M.near||T!==M.far)$.updateRenderState({depthNear:M.near,depthFar:M.far}),z=M.near,T=M.far;_.layers.mask=K0.layers.mask|2,P.layers.mask=K0.layers.mask|4,M.layers.mask=_.layers.mask|P.layers.mask;let h0=K0.parent,A0=M.cameras;o(M,h0);for(let i0=0;i0<A0.length;i0++)o(A0[i0],h0);if(A0.length===2)V0(M,_,P);else M.projectionMatrix.copy(_.projectionMatrix);q0(K0,M,h0)};function q0(K0,M0,c0){if(c0===null)K0.matrix.copy(M0.matrixWorld);else K0.matrix.copy(c0.matrixWorld),K0.matrix.invert(),K0.matrix.multiply(M0.matrixWorld);if(K0.matrix.decompose(K0.position,K0.quaternion,K0.scale),K0.updateMatrixWorld(!0),K0.projectionMatrix.copy(M0.projectionMatrix),K0.projectionMatrixInverse.copy(M0.projectionMatrixInverse),K0.isPerspectiveCamera)K0.fov=e9*2*Math.atan(1/K0.projectionMatrix.elements[5]),K0.zoom=1}this.getCamera=function(){return M},this.getFoveation=function(){if(G===null&&V===null)return;return K},this.setFoveation=function(K0){if(K=K0,G!==null)G.fixedFoveation=K0;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=K0},this.hasDepthSensing=function(){return O.texture!==null},this.getDepthSensingMesh=function(){return O.getMesh(M)};let L0=null;function n0(K0,M0){if(U=M0.getViewerPose(H||Y),D=M0,U!==null){let c0=U.views;if(V!==null)J.setRenderTargetFramebuffer(F,V.framebuffer),J.setRenderTarget(F);let h0=!1;if(c0.length!==M.cameras.length)M.cameras.length=0,h0=!0;for(let i0=0;i0<c0.length;i0++){let W8=c0[i0],a0=null;if(V!==null)a0=V.getViewport(W8);else{let P0=q.getViewSubImage(G,W8);if(a0=P0.viewport,i0===0)J.setRenderTargetTextures(F,P0.colorTexture,G.ignoreDepthValues?void 0:P0.depthStencilTexture),J.setRenderTarget(F)}let D0=v[i0];if(D0===void 0)D0=new H5,D0.layers.enable(i0),D0.viewport=new L8,v[i0]=D0;if(D0.matrix.fromArray(W8.transform.matrix),D0.matrix.decompose(D0.position,D0.quaternion,D0.scale),D0.projectionMatrix.fromArray(W8.projectionMatrix),D0.projectionMatrixInverse.copy(D0.projectionMatrix).invert(),D0.viewport.set(a0.x,a0.y,a0.width,a0.height),i0===0)M.matrix.copy(D0.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale);if(h0===!0)M.cameras.push(D0)}let A0=$.enabledFeatures;if(A0&&A0.includes("depth-sensing")){let i0=q.getDepthInformation(c0[0]);if(i0&&i0.isValid&&i0.texture)O.init(J,i0,$.renderState)}}for(let c0=0;c0<C.length;c0++){let h0=E[c0],A0=C[c0];if(h0!==null&&A0!==void 0)A0.update(h0,M0,H||Y)}if(L0)L0(K0,M0);if(M0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:M0});D=null}let o0=new WW;o0.setAnimationLoop(n0),this.setAnimationLoop=function(K0){L0=K0},this.dispose=function(){}}}var u6=new c5,vq=new O8;function jq(J,Z){function Q(N,F){if(N.matrixAutoUpdate===!0)N.updateMatrix();F.value.copy(N.matrix)}function $(N,F){if(F.color.getRGB(N.fogColor.value,ZW(J)),F.isFog)N.fogNear.value=F.near,N.fogFar.value=F.far;else if(F.isFogExp2)N.fogDensity.value=F.density}function W(N,F,C,E,B){if(F.isMeshBasicMaterial)Y(N,F);else if(F.isMeshLambertMaterial)Y(N,F);else if(F.isMeshToonMaterial)Y(N,F),G(N,F);else if(F.isMeshPhongMaterial)Y(N,F),q(N,F);else if(F.isMeshStandardMaterial){if(Y(N,F),V(N,F),F.isMeshPhysicalMaterial)D(N,F,B)}else if(F.isMeshMatcapMaterial)Y(N,F),O(N,F);else if(F.isMeshDepthMaterial)Y(N,F);else if(F.isMeshDistanceMaterial)Y(N,F),R(N,F);else if(F.isMeshNormalMaterial)Y(N,F);else if(F.isLineBasicMaterial){if(X(N,F),F.isLineDashedMaterial)K(N,F)}else if(F.isPointsMaterial)H(N,F,C,E);else if(F.isSpriteMaterial)U(N,F);else if(F.isShadowMaterial)N.color.value.copy(F.color),N.opacity.value=F.opacity;else if(F.isShaderMaterial)F.uniformsNeedUpdate=!1}function Y(N,F){if(N.opacity.value=F.opacity,F.color)N.diffuse.value.copy(F.color);if(F.emissive)N.emissive.value.copy(F.emissive).multiplyScalar(F.emissiveIntensity);if(F.map)N.map.value=F.map,Q(F.map,N.mapTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.bumpMap){if(N.bumpMap.value=F.bumpMap,Q(F.bumpMap,N.bumpMapTransform),N.bumpScale.value=F.bumpScale,F.side===1)N.bumpScale.value*=-1}if(F.normalMap){if(N.normalMap.value=F.normalMap,Q(F.normalMap,N.normalMapTransform),N.normalScale.value.copy(F.normalScale),F.side===1)N.normalScale.value.negate()}if(F.displacementMap)N.displacementMap.value=F.displacementMap,Q(F.displacementMap,N.displacementMapTransform),N.displacementScale.value=F.displacementScale,N.displacementBias.value=F.displacementBias;if(F.emissiveMap)N.emissiveMap.value=F.emissiveMap,Q(F.emissiveMap,N.emissiveMapTransform);if(F.specularMap)N.specularMap.value=F.specularMap,Q(F.specularMap,N.specularMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest;let C=Z.get(F),E=C.envMap,B=C.envMapRotation;if(E){if(N.envMap.value=E,u6.copy(B),u6.x*=-1,u6.y*=-1,u6.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1)u6.y*=-1,u6.z*=-1;N.envMapRotation.value.setFromMatrix4(vq.makeRotationFromEuler(u6)),N.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,N.reflectivity.value=F.reflectivity,N.ior.value=F.ior,N.refractionRatio.value=F.refractionRatio}if(F.lightMap)N.lightMap.value=F.lightMap,N.lightMapIntensity.value=F.lightMapIntensity,Q(F.lightMap,N.lightMapTransform);if(F.aoMap)N.aoMap.value=F.aoMap,N.aoMapIntensity.value=F.aoMapIntensity,Q(F.aoMap,N.aoMapTransform)}function X(N,F){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,F.map)N.map.value=F.map,Q(F.map,N.mapTransform)}function K(N,F){N.dashSize.value=F.dashSize,N.totalSize.value=F.dashSize+F.gapSize,N.scale.value=F.scale}function H(N,F,C,E){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,N.size.value=F.size*C,N.scale.value=E*0.5,F.map)N.map.value=F.map,Q(F.map,N.uvTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest}function U(N,F){if(N.diffuse.value.copy(F.color),N.opacity.value=F.opacity,N.rotation.value=F.rotation,F.map)N.map.value=F.map,Q(F.map,N.mapTransform);if(F.alphaMap)N.alphaMap.value=F.alphaMap,Q(F.alphaMap,N.alphaMapTransform);if(F.alphaTest>0)N.alphaTest.value=F.alphaTest}function q(N,F){N.specular.value.copy(F.specular),N.shininess.value=Math.max(F.shininess,0.0001)}function G(N,F){if(F.gradientMap)N.gradientMap.value=F.gradientMap}function V(N,F){if(N.metalness.value=F.metalness,F.metalnessMap)N.metalnessMap.value=F.metalnessMap,Q(F.metalnessMap,N.metalnessMapTransform);if(N.roughness.value=F.roughness,F.roughnessMap)N.roughnessMap.value=F.roughnessMap,Q(F.roughnessMap,N.roughnessMapTransform);if(F.envMap)N.envMapIntensity.value=F.envMapIntensity}function D(N,F,C){if(N.ior.value=F.ior,F.sheen>0){if(N.sheenColor.value.copy(F.sheenColor).multiplyScalar(F.sheen),N.sheenRoughness.value=F.sheenRoughness,F.sheenColorMap)N.sheenColorMap.value=F.sheenColorMap,Q(F.sheenColorMap,N.sheenColorMapTransform);if(F.sheenRoughnessMap)N.sheenRoughnessMap.value=F.sheenRoughnessMap,Q(F.sheenRoughnessMap,N.sheenRoughnessMapTransform)}if(F.clearcoat>0){if(N.clearcoat.value=F.clearcoat,N.clearcoatRoughness.value=F.clearcoatRoughness,F.clearcoatMap)N.clearcoatMap.value=F.clearcoatMap,Q(F.clearcoatMap,N.clearcoatMapTransform);if(F.clearcoatRoughnessMap)N.clearcoatRoughnessMap.value=F.clearcoatRoughnessMap,Q(F.clearcoatRoughnessMap,N.clearcoatRoughnessMapTransform);if(F.clearcoatNormalMap){if(N.clearcoatNormalMap.value=F.clearcoatNormalMap,Q(F.clearcoatNormalMap,N.clearcoatNormalMapTransform),N.clearcoatNormalScale.value.copy(F.clearcoatNormalScale),F.side===1)N.clearcoatNormalScale.value.negate()}}if(F.dispersion>0)N.dispersion.value=F.dispersion;if(F.iridescence>0){if(N.iridescence.value=F.iridescence,N.iridescenceIOR.value=F.iridescenceIOR,N.iridescenceThicknessMinimum.value=F.iridescenceThicknessRange[0],N.iridescenceThicknessMaximum.value=F.iridescenceThicknessRange[1],F.iridescenceMap)N.iridescenceMap.value=F.iridescenceMap,Q(F.iridescenceMap,N.iridescenceMapTransform);if(F.iridescenceThicknessMap)N.iridescenceThicknessMap.value=F.iridescenceThicknessMap,Q(F.iridescenceThicknessMap,N.iridescenceThicknessMapTransform)}if(F.transmission>0){if(N.transmission.value=F.transmission,N.transmissionSamplerMap.value=C.texture,N.transmissionSamplerSize.value.set(C.width,C.height),F.transmissionMap)N.transmissionMap.value=F.transmissionMap,Q(F.transmissionMap,N.transmissionMapTransform);if(N.thickness.value=F.thickness,F.thicknessMap)N.thicknessMap.value=F.thicknessMap,Q(F.thicknessMap,N.thicknessMapTransform);N.attenuationDistance.value=F.attenuationDistance,N.attenuationColor.value.copy(F.attenuationColor)}if(F.anisotropy>0){if(N.anisotropyVector.value.set(F.anisotropy*Math.cos(F.anisotropyRotation),F.anisotropy*Math.sin(F.anisotropyRotation)),F.anisotropyMap)N.anisotropyMap.value=F.anisotropyMap,Q(F.anisotropyMap,N.anisotropyMapTransform)}if(N.specularIntensity.value=F.specularIntensity,N.specularColor.value.copy(F.specularColor),F.specularColorMap)N.specularColorMap.value=F.specularColorMap,Q(F.specularColorMap,N.specularColorMapTransform);if(F.specularIntensityMap)N.specularIntensityMap.value=F.specularIntensityMap,Q(F.specularIntensityMap,N.specularIntensityMapTransform)}function O(N,F){if(F.matcap)N.matcap.value=F.matcap}function R(N,F){let C=Z.get(F).light;N.referencePosition.value.setFromMatrixPosition(C.matrixWorld),N.nearDistance.value=C.shadow.camera.near,N.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function xq(J,Z,Q,$){let W={},Y={},X=[],K=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(C,E){let B=E.program;$.uniformBlockBinding(C,B)}function U(C,E){let B=W[C.id];if(B===void 0)O(C),B=q(C),W[C.id]=B,C.addEventListener("dispose",N);let S=E.program;$.updateUBOMapping(C,S);let _=Z.render.frame;if(Y[C.id]!==_)V(C),Y[C.id]=_}function q(C){let E=G();C.__bindingPointIndex=E;let B=J.createBuffer(),S=C.__size,_=C.usage;return J.bindBuffer(J.UNIFORM_BUFFER,B),J.bufferData(J.UNIFORM_BUFFER,S,_),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,E,B),B}function G(){for(let C=0;C<K;C++)if(X.indexOf(C)===-1)return X.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(C){let E=W[C.id],B=C.uniforms,S=C.__cache;J.bindBuffer(J.UNIFORM_BUFFER,E);for(let _=0,P=B.length;_<P;_++){let v=Array.isArray(B[_])?B[_]:[B[_]];for(let M=0,z=v.length;M<z;M++){let T=v[M];if(D(T,_,M,S)===!0){let f=T.__offset,h=Array.isArray(T.value)?T.value:[T.value],l=0;for(let c=0;c<h.length;c++){let r=h[c],V0=R(r);if(typeof r==="number"||typeof r==="boolean")T.__data[0]=r,J.bufferSubData(J.UNIFORM_BUFFER,f+l,T.__data);else if(r.isMatrix3)T.__data[0]=r.elements[0],T.__data[1]=r.elements[1],T.__data[2]=r.elements[2],T.__data[3]=0,T.__data[4]=r.elements[3],T.__data[5]=r.elements[4],T.__data[6]=r.elements[5],T.__data[7]=0,T.__data[8]=r.elements[6],T.__data[9]=r.elements[7],T.__data[10]=r.elements[8],T.__data[11]=0;else r.toArray(T.__data,l),l+=V0.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,f,T.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function D(C,E,B,S){let _=C.value,P=E+"_"+B;if(S[P]===void 0){if(typeof _==="number"||typeof _==="boolean")S[P]=_;else S[P]=_.clone();return!0}else{let v=S[P];if(typeof _==="number"||typeof _==="boolean"){if(v!==_)return S[P]=_,!0}else if(v.equals(_)===!1)return v.copy(_),!0}return!1}function O(C){let E=C.uniforms,B=0,S=16;for(let P=0,v=E.length;P<v;P++){let M=Array.isArray(E[P])?E[P]:[E[P]];for(let z=0,T=M.length;z<T;z++){let f=M[z],h=Array.isArray(f.value)?f.value:[f.value];for(let l=0,c=h.length;l<c;l++){let r=h[l],V0=R(r),o=B%S,q0=o%V0.boundary,L0=o+q0;if(B+=q0,L0!==0&&S-L0<V0.storage)B+=S-L0;f.__data=new Float32Array(V0.storage/Float32Array.BYTES_PER_ELEMENT),f.__offset=B,B+=V0.storage}}}let _=B%S;if(_>0)B+=S-_;return C.__size=B,C.__cache={},this}function R(C){let E={boundary:0,storage:0};if(typeof C==="number"||typeof C==="boolean")E.boundary=4,E.storage=4;else if(C.isVector2)E.boundary=8,E.storage=8;else if(C.isVector3||C.isColor)E.boundary=16,E.storage=12;else if(C.isVector4)E.boundary=16,E.storage=16;else if(C.isMatrix3)E.boundary=48,E.storage=48;else if(C.isMatrix4)E.boundary=64,E.storage=64;else if(C.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C);return E}function N(C){let E=C.target;E.removeEventListener("dispose",N);let B=X.indexOf(E.__bindingPointIndex);X.splice(B,1),J.deleteBuffer(W[E.id]),delete W[E.id],delete Y[E.id]}function F(){for(let C in W)J.deleteBuffer(W[C]);X=[],W={},Y={}}return{bind:H,update:U,dispose:F}}class lZ{constructor(J={}){let{canvas:Z=p4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:X=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:H=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:q=!1,reverseDepthBuffer:G=!1}=J;this.isWebGLRenderer=!0;let V;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");V=Q.getContextAttributes().alpha}else V=Y;let D=new Uint32Array(4),O=new Int32Array(4),R=null,N=null,F=[],C=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let E=this,B=!1,S=0,_=0,P=null,v=-1,M=null,z=new L8,T=new L8,f=null,h=new X0(0),l=0,c=Z.width,r=Z.height,V0=1,o=null,q0=null,L0=new L8(0,0,c,r),n0=new L8(0,0,c,r),o0=!1,K0=new AJ,M0=!1,c0=!1,h0=new O8,A0=new O8,i0=new A,W8=new L8,a0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D0=!1;function P0(){return P===null?V0:1}let y=Q;function x0(k,d){return Z.getContext(k,d)}try{let k={alpha:!0,depth:$,stencil:W,antialias:X,premultipliedAlpha:K,preserveDrawingBuffer:H,powerPreference:U,failIfMajorPerformanceCaveat:q};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",U0,!1),Z.addEventListener("webglcontextrestored",G0,!1),Z.addEventListener("webglcontextcreationerror",v0,!1),y===null){if(y=x0("webgl2",k),y===null)if(x0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let z0,u0,R0,Q0,H0,Y0,j,L,m,e,Z0,J0,g0,w0,I0,e0,B0,p0,K8,r0,b0,$8,q8,k8;function p(){if(z0=new aX(y),z0.init(),$8=new kq(y,z0),u0=new dX(y,z0,J,$8),R0=new Pq(y,z0),u0.reverseDepthBuffer&&G)R0.buffers.depth.setReversed(!0);Q0=new eX(y),H0=new Gq,Y0=new Iq(y,z0,R0,H0,u0,$8,Q0),j=new nX(E),L=new oX(E),m=new X1(y),q8=new mX(y,m),e=new rX(y,m,Q0,q8),Z0=new ZK(y,e,m,Q0),K8=new JK(y,u0,Y0),e0=new cX(H0),J0=new Vq(E,j,L,z0,u0,q8,e0),g0=new jq(E,H0),w0=new Dq,I0=new zq(z0),p0=new uX(E,j,L,R0,Z0,V,K),B0=new Lq(E,Z0,u0),k8=new xq(y,Q0,u0,R0),r0=new lX(y,z0,Q0),b0=new tX(y,z0,Q0),Q0.programs=J0.programs,E.capabilities=u0,E.extensions=z0,E.properties=H0,E.renderLists=w0,E.shadowMap=B0,E.state=R0,E.info=Q0}p();let O0=new RW(E,y);this.xr=O0,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let k=z0.get("WEBGL_lose_context");if(k)k.loseContext()},this.forceContextRestore=function(){let k=z0.get("WEBGL_lose_context");if(k)k.restoreContext()},this.getPixelRatio=function(){return V0},this.setPixelRatio=function(k){if(k===void 0)return;V0=k,this.setSize(c,r,!1)},this.getSize=function(k){return k.set(c,r)},this.setSize=function(k,d,a=!0){if(O0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(c=k,r=d,Z.width=Math.floor(k*V0),Z.height=Math.floor(d*V0),a===!0)Z.style.width=k+"px",Z.style.height=d+"px";this.setViewport(0,0,k,d)},this.getDrawingBufferSize=function(k){return k.set(c*V0,r*V0).floor()},this.setDrawingBufferSize=function(k,d,a){c=k,r=d,V0=a,Z.width=Math.floor(k*a),Z.height=Math.floor(d*a),this.setViewport(0,0,k,d)},this.getCurrentViewport=function(k){return k.copy(z)},this.getViewport=function(k){return k.copy(L0)},this.setViewport=function(k,d,a,i){if(k.isVector4)L0.set(k.x,k.y,k.z,k.w);else L0.set(k,d,a,i);R0.viewport(z.copy(L0).multiplyScalar(V0).round())},this.getScissor=function(k){return k.copy(n0)},this.setScissor=function(k,d,a,i){if(k.isVector4)n0.set(k.x,k.y,k.z,k.w);else n0.set(k,d,a,i);R0.scissor(T.copy(n0).multiplyScalar(V0).round())},this.getScissorTest=function(){return o0},this.setScissorTest=function(k){R0.setScissorTest(o0=k)},this.setOpaqueSort=function(k){o=k},this.setTransparentSort=function(k){q0=k},this.getClearColor=function(k){return k.copy(p0.getClearColor())},this.setClearColor=function(){p0.setClearColor.apply(p0,arguments)},this.getClearAlpha=function(){return p0.getClearAlpha()},this.setClearAlpha=function(){p0.setClearAlpha.apply(p0,arguments)},this.clear=function(k=!0,d=!0,a=!0){let i=0;if(k){let u=!1;if(P!==null){let C0=P.texture.format;u=C0===1033||C0===1031||C0===1029}if(u){let C0=P.texture.type,j0=C0===1009||C0===1014||C0===1012||C0===1020||C0===1017||C0===1018,l0=p0.getClearColor(),d0=p0.getClearAlpha(),J8=l0.r,I=l0.g,w=l0.b;if(j0)D[0]=J8,D[1]=I,D[2]=w,D[3]=d0,y.clearBufferuiv(y.COLOR,0,D);else O[0]=J8,O[1]=I,O[2]=w,O[3]=d0,y.clearBufferiv(y.COLOR,0,O)}else i|=y.COLOR_BUFFER_BIT}if(d)i|=y.DEPTH_BUFFER_BIT;if(a)i|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);y.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",U0,!1),Z.removeEventListener("webglcontextrestored",G0,!1),Z.removeEventListener("webglcontextcreationerror",v0,!1),w0.dispose(),I0.dispose(),H0.dispose(),j.dispose(),L.dispose(),Z0.dispose(),q8.dispose(),k8.dispose(),J0.dispose(),O0.dispose(),O0.removeEventListener("sessionstart",_5),O0.removeEventListener("sessionend",v9),S5.stop()};function U0(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function G0(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let k=Q0.autoReset,d=B0.enabled,a=B0.autoUpdate,i=B0.needsUpdate,u=B0.type;p(),Q0.autoReset=k,B0.enabled=d,B0.autoUpdate=a,B0.needsUpdate=i,B0.type=u}function v0(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function _0(k){let d=k.target;d.removeEventListener("dispose",_0),Q8(d)}function Q8(k){w8(k),H0.remove(k)}function w8(k){let d=H0.get(k).programs;if(d!==void 0){if(d.forEach(function(a){J0.releaseProgram(a)}),k.isShaderMaterial)J0.releaseShaderCache(k)}}this.renderBufferDirect=function(k,d,a,i,u,C0){if(d===null)d=a0;let j0=u.isMesh&&u.matrixWorld.determinant()<0,l0=x9(k,d,a,i,u);R0.setMaterial(i,j0);let d0=a.index,J8=1;if(i.wireframe===!0){if(d0=e.getWireframeAttribute(a),d0===void 0)return;J8=2}let I=a.drawRange,w=a.attributes.position,x=I.start*J8,b=(I.start+I.count)*J8;if(C0!==null)x=Math.max(x,C0.start*J8),b=Math.min(b,(C0.start+C0.count)*J8);if(d0!==null)x=Math.max(x,0),b=Math.min(b,d0.count);else if(w!==void 0&&w!==null)x=Math.max(x,0),b=Math.min(b,w.count);let g=b-x;if(g<0||g===1/0)return;q8.setup(u,i,l0,a,d0);let n,W0=r0;if(d0!==null)n=m.get(d0),W0=b0,W0.setIndex(n);if(u.isMesh)if(i.wireframe===!0)R0.setLineWidth(i.wireframeLinewidth*P0()),W0.setMode(y.LINES);else W0.setMode(y.TRIANGLES);else if(u.isLine){let t=i.linewidth;if(t===void 0)t=1;if(R0.setLineWidth(t*P0()),u.isLineSegments)W0.setMode(y.LINES);else if(u.isLineLoop)W0.setMode(y.LINE_LOOP);else W0.setMode(y.LINE_STRIP)}else if(u.isPoints)W0.setMode(y.POINTS);else if(u.isSprite)W0.setMode(y.TRIANGLES);if(u.isBatchedMesh)if(u._multiDrawInstances!==null)W0.renderMultiDrawInstances(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount,u._multiDrawInstances);else if(!z0.get("WEBGL_multi_draw")){let{_multiDrawStarts:t,_multiDrawCounts:f0,_multiDrawCount:y0}=u,j8=d0?m.get(d0).bytesPerElement:1,v5=H0.get(i).currentProgram.getUniforms();for(let T8=0;T8<y0;T8++)v5.setValue(y,"_gl_DrawID",T8),W0.render(t[T8]/j8,f0[T8])}else W0.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)W0.renderInstances(x,g,u.count);else if(a.isInstancedBufferGeometry){let t=a._maxInstanceCount!==void 0?a._maxInstanceCount:1/0,f0=Math.min(a.instanceCount,t);W0.renderInstances(x,g,f0)}else W0.render(x,g)};function p8(k,d,a){if(k.transparent===!0&&k.side===2&&k.forceSinglePass===!1)k.side=1,k.needsUpdate=!0,y6(k,d,a),k.side=0,k.needsUpdate=!0,y6(k,d,a),k.side=2;else y6(k,d,a)}this.compile=function(k,d,a=null){if(a===null)a=k;if(N=I0.get(a),N.init(d),C.push(N),a.traverseVisible(function(u){if(u.isLight&&u.layers.test(d.layers)){if(N.pushLight(u),u.castShadow)N.pushShadow(u)}}),k!==a)k.traverseVisible(function(u){if(u.isLight&&u.layers.test(d.layers)){if(N.pushLight(u),u.castShadow)N.pushShadow(u)}});N.setupLights();let i=new Set;return k.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let C0=u.material;if(C0)if(Array.isArray(C0))for(let j0=0;j0<C0.length;j0++){let l0=C0[j0];p8(l0,a,u),i.add(l0)}else p8(C0,a,u),i.add(C0)}),C.pop(),N=null,i},this.compileAsync=function(k,d,a=null){let i=this.compile(k,d,a);return new Promise((u)=>{function C0(){if(i.forEach(function(j0){if(H0.get(j0).currentProgram.isReady())i.delete(j0)}),i.size===0){u(k);return}setTimeout(C0,10)}if(z0.get("KHR_parallel_shader_compile")!==null)C0();else setTimeout(C0,10)})};let E8=null;function B5(k){if(E8)E8(k)}function _5(){S5.stop()}function v9(){S5.start()}let S5=new WW;if(S5.setAnimationLoop(B5),typeof self<"u")S5.setContext(self);this.setAnimationLoop=function(k){E8=k,O0.setAnimationLoop(k),k===null?S5.stop():S5.start()},O0.addEventListener("sessionstart",_5),O0.addEventListener("sessionend",v9),this.render=function(k,d){if(d!==void 0&&d.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(d.parent===null&&d.matrixWorldAutoUpdate===!0)d.updateMatrixWorld();if(O0.enabled===!0&&O0.isPresenting===!0){if(O0.cameraAutoUpdate===!0)O0.updateCamera(d);d=O0.getCamera()}if(k.isScene===!0)k.onBeforeRender(E,k,d,P);if(N=I0.get(k,C.length),N.init(d),C.push(N),A0.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),K0.setFromProjectionMatrix(A0),c0=this.localClippingEnabled,M0=e0.init(this.clippingPlanes,c0),R=w0.get(k,F.length),R.init(),F.push(R),O0.enabled===!0&&O0.isPresenting===!0){let C0=E.xr.getDepthSensingMesh();if(C0!==null)J9(C0,d,-1/0,E.sortObjects)}if(J9(k,d,0,E.sortObjects),R.finish(),E.sortObjects===!0)R.sort(o,q0);if(D0=O0.enabled===!1||O0.isPresenting===!1||O0.hasDepthSensing()===!1,D0)p0.addToRenderList(R,k);if(this.info.render.frame++,M0===!0)e0.beginShadows();let a=N.state.shadowsArray;if(B0.render(a,k,d),M0===!0)e0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:i,transmissive:u}=R;if(N.setupLights(),d.isArrayCamera){let C0=d.cameras;if(u.length>0)for(let j0=0,l0=C0.length;j0<l0;j0++){let d0=C0[j0];T7(i,u,k,d0)}if(D0)p0.render(k);for(let j0=0,l0=C0.length;j0<l0;j0++){let d0=C0[j0];w7(R,k,d0,d0.viewport)}}else{if(u.length>0)T7(i,u,k,d);if(D0)p0.render(k);w7(R,k,d)}if(P!==null)Y0.updateMultisampleRenderTarget(P),Y0.updateRenderTargetMipmap(P);if(k.isScene===!0)k.onAfterRender(E,k,d);if(q8.resetDefaultState(),v=-1,M=null,C.pop(),C.length>0){if(N=C[C.length-1],M0===!0)e0.setGlobalState(E.clippingPlanes,N.state.camera)}else N=null;if(F.pop(),F.length>0)R=F[F.length-1];else R=null};function J9(k,d,a,i){if(k.visible===!1)return;if(k.layers.test(d.layers)){if(k.isGroup)a=k.renderOrder;else if(k.isLOD){if(k.autoUpdate===!0)k.update(d)}else if(k.isLight){if(N.pushLight(k),k.castShadow)N.pushShadow(k)}else if(k.isSprite){if(!k.frustumCulled||K0.intersectsSprite(k)){if(i)W8.setFromMatrixPosition(k.matrixWorld).applyMatrix4(A0);let j0=Z0.update(k),l0=k.material;if(l0.visible)R.push(k,j0,l0,a,W8.z,null)}}else if(k.isMesh||k.isLine||k.isPoints){if(!k.frustumCulled||K0.intersectsObject(k)){let j0=Z0.update(k),l0=k.material;if(i){if(k.boundingSphere!==void 0){if(k.boundingSphere===null)k.computeBoundingSphere();W8.copy(k.boundingSphere.center)}else{if(j0.boundingSphere===null)j0.computeBoundingSphere();W8.copy(j0.boundingSphere.center)}W8.applyMatrix4(k.matrixWorld).applyMatrix4(A0)}if(Array.isArray(l0)){let d0=j0.groups;for(let J8=0,I=d0.length;J8<I;J8++){let w=d0[J8],x=l0[w.materialIndex];if(x&&x.visible)R.push(k,j0,x,a,W8.z,w)}}else if(l0.visible)R.push(k,j0,l0,a,W8.z,null)}}}let C0=k.children;for(let j0=0,l0=C0.length;j0<l0;j0++)J9(C0[j0],d,a,i)}function w7(k,d,a,i){let{opaque:u,transmissive:C0,transparent:j0}=k;if(N.setupLightsView(a),M0===!0)e0.setGlobalState(E.clippingPlanes,a);if(i)R0.viewport(z.copy(i));if(u.length>0)x6(u,d,a);if(C0.length>0)x6(C0,d,a);if(j0.length>0)x6(j0,d,a);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function T7(k,d,a,i){if((a.isScene===!0?a.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[i.id]===void 0)N.state.transmissionRenderTarget[i.id]=new $5(1,1,{generateMipmaps:!0,type:z0.has("EXT_color_buffer_half_float")||z0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:N8.workingColorSpace});let C0=N.state.transmissionRenderTarget[i.id],j0=i.viewport||z;C0.setSize(j0.z,j0.w);let l0=E.getRenderTarget();if(E.setRenderTarget(C0),E.getClearColor(h),l=E.getClearAlpha(),l<1)E.setClearColor(16777215,0.5);if(E.clear(),D0)p0.render(a);let d0=E.toneMapping;E.toneMapping=0;let J8=i.viewport;if(i.viewport!==void 0)i.viewport=void 0;if(N.setupLightsView(i),M0===!0)e0.setGlobalState(E.clippingPlanes,i);if(x6(k,a,i),Y0.updateMultisampleRenderTarget(C0),Y0.updateRenderTargetMipmap(C0),z0.has("WEBGL_multisampled_render_to_texture")===!1){let I=!1;for(let w=0,x=d.length;w<x;w++){let b=d[w],g=b.object,n=b.geometry,W0=b.material,t=b.group;if(W0.side===2&&g.layers.test(i.layers)){let f0=W0.side;W0.side=1,W0.needsUpdate=!0,S7(g,a,i,n,W0,t),W0.side=f0,W0.needsUpdate=!0,I=!0}}if(I===!0)Y0.updateMultisampleRenderTarget(C0),Y0.updateRenderTargetMipmap(C0)}if(E.setRenderTarget(l0),E.setClearColor(h,l),J8!==void 0)i.viewport=J8;E.toneMapping=d0}function x6(k,d,a){let i=d.isScene===!0?d.overrideMaterial:null;for(let u=0,C0=k.length;u<C0;u++){let j0=k[u],l0=j0.object,d0=j0.geometry,J8=i===null?j0.material:i,I=j0.group;if(l0.layers.test(a.layers))S7(l0,d,a,d0,J8,I)}}function S7(k,d,a,i,u,C0){if(k.onBeforeRender(E,d,a,i,u,C0),k.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),u.onBeforeRender(E,d,a,i,k,C0),u.transparent===!0&&u.side===2&&u.forceSinglePass===!1)u.side=1,u.needsUpdate=!0,E.renderBufferDirect(a,d,i,u,k,C0),u.side=0,u.needsUpdate=!0,E.renderBufferDirect(a,d,i,u,k,C0),u.side=2;else E.renderBufferDirect(a,d,i,u,k,C0);k.onAfterRender(E,d,a,i,u,C0)}function y6(k,d,a){if(d.isScene!==!0)d=a0;let i=H0.get(k),u=N.state.lights,C0=N.state.shadowsArray,j0=u.state.version,l0=J0.getParameters(k,u.state,C0,d,a),d0=J0.getProgramCacheKey(l0),J8=i.programs;if(i.environment=k.isMeshStandardMaterial?d.environment:null,i.fog=d.fog,i.envMap=(k.isMeshStandardMaterial?L:j).get(k.envMap||i.environment),i.envMapRotation=i.environment!==null&&k.envMap===null?d.environmentRotation:k.envMapRotation,J8===void 0)k.addEventListener("dispose",_0),J8=new Map,i.programs=J8;let I=J8.get(d0);if(I!==void 0){if(i.currentProgram===I&&i.lightsStateVersion===j0)return j9(k,l0),I}else l0.uniforms=J0.getUniforms(k),k.onBeforeCompile(l0,E),I=J0.acquireProgram(l0,d0),J8.set(d0,I),i.uniforms=l0.uniforms;let w=i.uniforms;if(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)w.clippingPlanes=e0.uniform;if(j9(k,l0),i.needsLights=x7(k),i.lightsStateVersion=j0,i.needsLights)w.ambientLightColor.value=u.state.ambient,w.lightProbe.value=u.state.probe,w.directionalLights.value=u.state.directional,w.directionalLightShadows.value=u.state.directionalShadow,w.spotLights.value=u.state.spot,w.spotLightShadows.value=u.state.spotShadow,w.rectAreaLights.value=u.state.rectArea,w.ltc_1.value=u.state.rectAreaLTC1,w.ltc_2.value=u.state.rectAreaLTC2,w.pointLights.value=u.state.point,w.pointLightShadows.value=u.state.pointShadow,w.hemisphereLights.value=u.state.hemi,w.directionalShadowMap.value=u.state.directionalShadowMap,w.directionalShadowMatrix.value=u.state.directionalShadowMatrix,w.spotShadowMap.value=u.state.spotShadowMap,w.spotLightMatrix.value=u.state.spotLightMatrix,w.spotLightMap.value=u.state.spotLightMap,w.pointShadowMap.value=u.state.pointShadowMap,w.pointShadowMatrix.value=u.state.pointShadowMatrix;return i.currentProgram=I,i.uniformsList=null,I}function v7(k){if(k.uniformsList===null){let d=k.currentProgram.getUniforms();k.uniformsList=a9.seqWithValue(d.seq,k.uniforms)}return k.uniformsList}function j9(k,d){let a=H0.get(k);a.outputColorSpace=d.outputColorSpace,a.batching=d.batching,a.batchingColor=d.batchingColor,a.instancing=d.instancing,a.instancingColor=d.instancingColor,a.instancingMorph=d.instancingMorph,a.skinning=d.skinning,a.morphTargets=d.morphTargets,a.morphNormals=d.morphNormals,a.morphColors=d.morphColors,a.morphTargetsCount=d.morphTargetsCount,a.numClippingPlanes=d.numClippingPlanes,a.numIntersection=d.numClipIntersection,a.vertexAlphas=d.vertexAlphas,a.vertexTangents=d.vertexTangents,a.toneMapping=d.toneMapping}function x9(k,d,a,i,u){if(d.isScene!==!0)d=a0;Y0.resetTextureUnits();let C0=d.fog,j0=i.isMeshStandardMaterial?d.environment:null,l0=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:"srgb-linear",d0=(i.isMeshStandardMaterial?L:j).get(i.envMap||j0),J8=i.vertexColors===!0&&!!a.attributes.color&&a.attributes.color.itemSize===4,I=!!a.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),w=!!a.morphAttributes.position,x=!!a.morphAttributes.normal,b=!!a.morphAttributes.color,g=0;if(i.toneMapped){if(P===null||P.isXRRenderTarget===!0)g=E.toneMapping}let n=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,W0=n!==void 0?n.length:0,t=H0.get(i),f0=N.state.lights;if(M0===!0){if(c0===!0||k!==M){let X5=k===M&&i.id===v;e0.setState(i,k,X5)}}let y0=!1;if(i.version===t.__version){if(t.needsLights&&t.lightsStateVersion!==f0.state.version)y0=!0;else if(t.outputColorSpace!==l0)y0=!0;else if(u.isBatchedMesh&&t.batching===!1)y0=!0;else if(!u.isBatchedMesh&&t.batching===!0)y0=!0;else if(u.isBatchedMesh&&t.batchingColor===!0&&u.colorTexture===null)y0=!0;else if(u.isBatchedMesh&&t.batchingColor===!1&&u.colorTexture!==null)y0=!0;else if(u.isInstancedMesh&&t.instancing===!1)y0=!0;else if(!u.isInstancedMesh&&t.instancing===!0)y0=!0;else if(u.isSkinnedMesh&&t.skinning===!1)y0=!0;else if(!u.isSkinnedMesh&&t.skinning===!0)y0=!0;else if(u.isInstancedMesh&&t.instancingColor===!0&&u.instanceColor===null)y0=!0;else if(u.isInstancedMesh&&t.instancingColor===!1&&u.instanceColor!==null)y0=!0;else if(u.isInstancedMesh&&t.instancingMorph===!0&&u.morphTexture===null)y0=!0;else if(u.isInstancedMesh&&t.instancingMorph===!1&&u.morphTexture!==null)y0=!0;else if(t.envMap!==d0)y0=!0;else if(i.fog===!0&&t.fog!==C0)y0=!0;else if(t.numClippingPlanes!==void 0&&(t.numClippingPlanes!==e0.numPlanes||t.numIntersection!==e0.numIntersection))y0=!0;else if(t.vertexAlphas!==J8)y0=!0;else if(t.vertexTangents!==I)y0=!0;else if(t.morphTargets!==w)y0=!0;else if(t.morphNormals!==x)y0=!0;else if(t.morphColors!==b)y0=!0;else if(t.toneMapping!==g)y0=!0;else if(t.morphTargetsCount!==W0)y0=!0}else y0=!0,t.__version=i.version;let j8=t.currentProgram;if(y0===!0)j8=y6(i,d,u);let v5=!1,T8=!1,f8=!1,V8=j8.getUniforms(),e8=t.uniforms;if(R0.useProgram(j8.program))v5=!0,T8=!0,f8=!0;if(i.id!==v)v=i.id,T8=!0;if(v5||M!==k){if(R0.buffers.depth.getReversed())h0.copy(k.projectionMatrix),u4(h0),m4(h0),V8.setValue(y,"projectionMatrix",h0);else V8.setValue(y,"projectionMatrix",k.projectionMatrix);V8.setValue(y,"viewMatrix",k.matrixWorldInverse);let L5=V8.map.cameraPosition;if(L5!==void 0)L5.setValue(y,i0.setFromMatrixPosition(k.matrixWorld));if(u0.logarithmicDepthBuffer)V8.setValue(y,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2));if(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)V8.setValue(y,"isOrthographic",k.isOrthographicCamera===!0);if(M!==k)M=k,T8=!0,f8=!0}if(u.isSkinnedMesh){V8.setOptional(y,u,"bindMatrix"),V8.setOptional(y,u,"bindMatrixInverse");let X5=u.skeleton;if(X5){if(X5.boneTexture===null)X5.computeBoneTexture();V8.setValue(y,"boneTexture",X5.boneTexture,Y0)}}if(u.isBatchedMesh){if(V8.setOptional(y,u,"batchingTexture"),V8.setValue(y,"batchingTexture",u._matricesTexture,Y0),V8.setOptional(y,u,"batchingIdTexture"),V8.setValue(y,"batchingIdTexture",u._indirectTexture,Y0),V8.setOptional(y,u,"batchingColorTexture"),u._colorsTexture!==null)V8.setValue(y,"batchingColorTexture",u._colorsTexture,Y0)}let Y6=a.morphAttributes;if(Y6.position!==void 0||Y6.normal!==void 0||Y6.color!==void 0)K8.update(u,a,j8);if(T8||t.receiveShadow!==u.receiveShadow)t.receiveShadow=u.receiveShadow,V8.setValue(y,"receiveShadow",u.receiveShadow);if(i.isMeshGouraudMaterial&&i.envMap!==null)e8.envMap.value=d0,e8.flipEnvMap.value=d0.isCubeTexture&&d0.isRenderTargetTexture===!1?-1:1;if(i.isMeshStandardMaterial&&i.envMap===null&&d.environment!==null)e8.envMapIntensity.value=d.environmentIntensity;if(T8){if(V8.setValue(y,"toneMappingExposure",E.toneMappingExposure),t.needsLights)j7(e8,f8);if(C0&&i.fog===!0)g0.refreshFogUniforms(e8,C0);g0.refreshMaterialUniforms(e8,i,V0,r,N.state.transmissionRenderTarget[k.id]),a9.upload(y,v7(t),e8,Y0)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0)a9.upload(y,v7(t),e8,Y0),i.uniformsNeedUpdate=!1;if(i.isSpriteMaterial)V8.setValue(y,"center",u.center);if(V8.setValue(y,"modelViewMatrix",u.modelViewMatrix),V8.setValue(y,"normalMatrix",u.normalMatrix),V8.setValue(y,"modelMatrix",u.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){let X5=i.uniformsGroups;for(let L5=0,u5=X5.length;L5<u5;L5++){let TQ=X5[L5];k8.update(TQ,j8),k8.bind(TQ,j8)}}return j8}function j7(k,d){k.ambientLightColor.needsUpdate=d,k.lightProbe.needsUpdate=d,k.directionalLights.needsUpdate=d,k.directionalLightShadows.needsUpdate=d,k.pointLights.needsUpdate=d,k.pointLightShadows.needsUpdate=d,k.spotLights.needsUpdate=d,k.spotLightShadows.needsUpdate=d,k.rectAreaLights.needsUpdate=d,k.hemisphereLights.needsUpdate=d}function x7(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}if(this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(k,d,a){H0.get(k.texture).__webglTexture=d,H0.get(k.depthTexture).__webglTexture=a;let i=H0.get(k);if(i.__hasExternalTextures=!0,i.__autoAllocateDepthBuffer=a===void 0,!i.__autoAllocateDepthBuffer){if(z0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(k,d){let a=H0.get(k);a.__webglFramebuffer=d,a.__useDefaultFramebuffer=d===void 0},this.setRenderTarget=function(k,d=0,a=0){P=k,S=d,_=a;let i=!0,u=null,C0=!1,j0=!1;if(k){let d0=H0.get(k);if(d0.__useDefaultFramebuffer!==void 0)R0.bindFramebuffer(y.FRAMEBUFFER,null),i=!1;else if(d0.__webglFramebuffer===void 0)Y0.setupRenderTarget(k);else if(d0.__hasExternalTextures)Y0.rebindTextures(k,H0.get(k.texture).__webglTexture,H0.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let w=k.depthTexture;if(d0.__boundDepthTexture!==w){if(w!==null&&H0.has(w)&&(k.width!==w.image.width||k.height!==w.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y0.setupDepthRenderbuffer(k)}}let J8=k.texture;if(J8.isData3DTexture||J8.isDataArrayTexture||J8.isCompressedArrayTexture)j0=!0;let I=H0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget){if(Array.isArray(I[d]))u=I[d][a];else u=I[d];C0=!0}else if(k.samples>0&&Y0.useMultisampledRTT(k)===!1)u=H0.get(k).__webglMultisampledFramebuffer;else if(Array.isArray(I))u=I[a];else u=I;z.copy(k.viewport),T.copy(k.scissor),f=k.scissorTest}else z.copy(L0).multiplyScalar(V0).floor(),T.copy(n0).multiplyScalar(V0).floor(),f=o0;if(R0.bindFramebuffer(y.FRAMEBUFFER,u)&&i)R0.drawBuffers(k,u);if(R0.viewport(z),R0.scissor(T),R0.setScissorTest(f),C0){let d0=H0.get(k.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+d,d0.__webglTexture,a)}else if(j0){let d0=H0.get(k.texture),J8=d||0;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,d0.__webglTexture,a||0,J8)}v=-1},this.readRenderTargetPixels=function(k,d,a,i,u,C0,j0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let l0=H0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&j0!==void 0)l0=l0[j0];if(l0){R0.bindFramebuffer(y.FRAMEBUFFER,l0);try{let d0=k.texture,J8=d0.format,I=d0.type;if(!u0.textureFormatReadable(J8)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!u0.textureTypeReadable(I)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(d>=0&&d<=k.width-i&&(a>=0&&a<=k.height-u))y.readPixels(d,a,i,u,$8.convert(J8),$8.convert(I),C0)}finally{let d0=P!==null?H0.get(P).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,d0)}}},this.readRenderTargetPixelsAsync=async function(k,d,a,i,u,C0,j0){if(!(k&&k.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let l0=H0.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&j0!==void 0)l0=l0[j0];if(l0){let d0=k.texture,J8=d0.format,I=d0.type;if(!u0.textureFormatReadable(J8))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!u0.textureTypeReadable(I))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(d>=0&&d<=k.width-i&&(a>=0&&a<=k.height-u)){R0.bindFramebuffer(y.FRAMEBUFFER,l0);let w=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,w),y.bufferData(y.PIXEL_PACK_BUFFER,C0.byteLength,y.STREAM_READ),y.readPixels(d,a,i,u,$8.convert(J8),$8.convert(I),0);let x=P!==null?H0.get(P).__webglFramebuffer:null;R0.bindFramebuffer(y.FRAMEBUFFER,x);let b=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await g4(y,b,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,w),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,C0),y.deleteBuffer(w),y.deleteSync(b),C0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,d=null,a=0){if(k.isTexture!==!0)n9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),d=arguments[0]||null,k=arguments[1];let i=Math.pow(2,-a),u=Math.floor(k.image.width*i),C0=Math.floor(k.image.height*i),j0=d!==null?d.x:0,l0=d!==null?d.y:0;Y0.setTexture2D(k,0),y.copyTexSubImage2D(y.TEXTURE_2D,a,0,0,j0,l0,u,C0),R0.unbindTexture()},this.copyTextureToTexture=function(k,d,a=null,i=null,u=0){if(k.isTexture!==!0)n9("WebGLRenderer: copyTextureToTexture function signature has changed."),i=arguments[0]||null,k=arguments[1],d=arguments[2],u=arguments[3]||0,a=null;let C0,j0,l0,d0,J8,I,w,x,b,g=k.isCompressedTexture?k.mipmaps[u]:k.image;if(a!==null)C0=a.max.x-a.min.x,j0=a.max.y-a.min.y,l0=a.isBox3?a.max.z-a.min.z:1,d0=a.min.x,J8=a.min.y,I=a.isBox3?a.min.z:0;else C0=g.width,j0=g.height,l0=g.depth||1,d0=0,J8=0,I=0;if(i!==null)w=i.x,x=i.y,b=i.z;else w=0,x=0,b=0;let n=$8.convert(d.format),W0=$8.convert(d.type),t;if(d.isData3DTexture)Y0.setTexture3D(d,0),t=y.TEXTURE_3D;else if(d.isDataArrayTexture||d.isCompressedArrayTexture)Y0.setTexture2DArray(d,0),t=y.TEXTURE_2D_ARRAY;else Y0.setTexture2D(d,0),t=y.TEXTURE_2D;y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,d.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,d.unpackAlignment);let f0=y.getParameter(y.UNPACK_ROW_LENGTH),y0=y.getParameter(y.UNPACK_IMAGE_HEIGHT),j8=y.getParameter(y.UNPACK_SKIP_PIXELS),v5=y.getParameter(y.UNPACK_SKIP_ROWS),T8=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,g.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,g.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,d0),y.pixelStorei(y.UNPACK_SKIP_ROWS,J8),y.pixelStorei(y.UNPACK_SKIP_IMAGES,I);let f8=k.isDataArrayTexture||k.isData3DTexture,V8=d.isDataArrayTexture||d.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let e8=H0.get(k),Y6=H0.get(d),X5=H0.get(e8.__renderTarget),L5=H0.get(Y6.__renderTarget);R0.bindFramebuffer(y.READ_FRAMEBUFFER,X5.__webglFramebuffer),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,L5.__webglFramebuffer);for(let u5=0;u5<l0;u5++){if(f8)y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,H0.get(k).__webglTexture,u,I+u5);if(k.isDepthTexture){if(V8)y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,H0.get(d).__webglTexture,u,b+u5);y.blitFramebuffer(d0,J8,C0,j0,w,x,C0,j0,y.DEPTH_BUFFER_BIT,y.NEAREST)}else if(V8)y.copyTexSubImage3D(t,u,w,x,b+u5,d0,J8,C0,j0);else y.copyTexSubImage2D(t,u,w,x,b+u5,d0,J8,C0,j0)}R0.bindFramebuffer(y.READ_FRAMEBUFFER,null),R0.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(V8)if(k.isDataTexture||k.isData3DTexture)y.texSubImage3D(t,u,w,x,b,C0,j0,l0,n,W0,g.data);else if(d.isCompressedArrayTexture)y.compressedTexSubImage3D(t,u,w,x,b,C0,j0,l0,n,g.data);else y.texSubImage3D(t,u,w,x,b,C0,j0,l0,n,W0,g);else if(k.isDataTexture)y.texSubImage2D(y.TEXTURE_2D,u,w,x,C0,j0,n,W0,g.data);else if(k.isCompressedTexture)y.compressedTexSubImage2D(y.TEXTURE_2D,u,w,x,g.width,g.height,n,g.data);else y.texSubImage2D(y.TEXTURE_2D,u,w,x,C0,j0,n,W0,g);if(y.pixelStorei(y.UNPACK_ROW_LENGTH,f0),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,y0),y.pixelStorei(y.UNPACK_SKIP_PIXELS,j8),y.pixelStorei(y.UNPACK_SKIP_ROWS,v5),y.pixelStorei(y.UNPACK_SKIP_IMAGES,T8),u===0&&d.generateMipmaps)y.generateMipmap(t);R0.unbindTexture()},this.copyTextureToTexture3D=function(k,d,a=null,i=null,u=0){if(k.isTexture!==!0)n9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),a=arguments[0]||null,i=arguments[1]||null,k=arguments[2],d=arguments[3],u=arguments[4]||0;return n9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,d,a,i,u)},this.initRenderTarget=function(k){if(H0.get(k).__webglFramebuffer===void 0)Y0.setupRenderTarget(k)},this.initTexture=function(k){if(k.isCubeTexture)Y0.setTextureCube(k,0);else if(k.isData3DTexture)Y0.setTexture3D(k,0);else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Y0.setTexture2DArray(k,0);else Y0.setTexture2D(k,0);R0.unbindTexture()},this.resetState=function(){S=0,_=0,P=null,R0.reset(),q8.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=N8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=N8._getUnpackColorSpace()}}class kJ{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new X0(J),this.density=Z}clone(){return new kJ(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class q7 extends I8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new c5,this.environmentIntensity=1,this.environmentRotation=new c5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class dZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=d5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=d5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=d5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var K5=new A;class Z7{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)K5.fromBufferAttribute(this,Z),K5.applyMatrix4(J),this.setXYZ(Z,K5.x,K5.y,K5.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)K5.fromBufferAttribute(this,Z),K5.applyNormalMatrix(J),this.setXYZ(Z,K5.x,K5.y,K5.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)K5.fromBufferAttribute(this,Z),K5.transformDirection(J),this.setXYZ(Z,K5.x,K5.y,K5.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=f5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=z8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=z8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=f5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=f5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=f5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=f5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=z8(Z,this.array),Q=z8(Q,this.array),$=z8($,this.array),W=z8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new S8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new Z7(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Z6 extends J6{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new X0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var D9,p9=new A,N9=new A,E9=new A,O9=new $0,g9=new $0,MW=new O8,ZJ=new A,u9=new A,QJ=new A,_$=new $0,BZ=new $0,L$=new $0;class O6 extends I8{constructor(J=new Z6){super();if(this.isSprite=!0,this.type="Sprite",D9===void 0){D9=new M8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new dZ(Z,5);D9.setIndex([0,1,2,0,2,3]),D9.setAttribute("position",new Z7(Q,3,0,!1)),D9.setAttribute("uv",new Z7(Q,2,3,!1))}this.geometry=D9,this.material=J,this.center=new $0(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(N9.setFromMatrixScale(this.matrixWorld),MW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),E9.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)N9.multiplyScalar(-E9.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;$J(ZJ.set(-0.5,-0.5,0),E9,Y,N9,$,W),$J(u9.set(0.5,-0.5,0),E9,Y,N9,$,W),$J(QJ.set(0.5,0.5,0),E9,Y,N9,$,W),_$.set(0,0),BZ.set(1,0),L$.set(1,1);let X=J.ray.intersectTriangle(ZJ,u9,QJ,!1,p9);if(X===null){if($J(u9.set(-0.5,0.5,0),E9,Y,N9,$,W),BZ.set(0,1),X=J.ray.intersectTriangle(ZJ,QJ,u9,!1,p9),X===null)return}let K=J.ray.origin.distanceTo(p9);if(K<J.near||K>J.far)return;Z.push({distance:K,point:p9.clone(),uv:P5.getInterpolation(p9,ZJ,u9,QJ,_$,BZ,L$,new $0),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function $J(J,Z,Q,$,W,Y){if(O9.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)g9.x=Y*O9.x-W*O9.y,g9.y=W*O9.x+Y*O9.y;else g9.copy(O9);J.copy(Z),J.x+=g9.x,J.y+=g9.y,J.applyMatrix4(MW)}class zW extends Q5{constructor(J=null,Z=1,Q=1,$,W,Y,X,K,H=1003,U=1003,q,G){super(null,Y,X,K,H,U,$,W,q,G);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class NJ extends S8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var R9=new O8,C$=new O8,WJ=[],P$=new D6,yq=new O8,m9=new s,l9=new N6;class n6 extends s{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new NJ(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,yq)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new D6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,R9),P$.copy(J.boundingBox).applyMatrix4(R9),this.boundingBox.union(P$)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new N6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,R9),l9.copy(J.boundingSphere).applyMatrix4(R9),this.boundingSphere.union(l9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let X=0;X<Q.length;X++)Q[X]=$[Y+X]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(m9.geometry=this.geometry,m9.material=this.material,m9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(l9.copy(this.boundingSphere),l9.applyMatrix4(Q),J.ray.intersectsSphere(l9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,R9),C$.multiplyMatrices(Q,R9),m9.matrixWorld=C$,m9.raycast(J,WJ);for(let Y=0,X=WJ.length;Y<X;Y++){let K=WJ[Y];K.instanceId=W,K.object=this,Z.push(K)}WJ.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new NJ(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new zW(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Q.length;H++)Y+=Q[H];let X=this.geometry.morphTargetsRelative?1:1-Y,K=$*J;W[K]=X,W.set(Q,K+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class wJ extends J6{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new X0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var EJ=new A,OJ=new A,A$=new O8,d9=new X7,YJ=new N6,_Z=new A,I$=new A;class BW extends I8{constructor(J=new M8,Z=new wJ){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)EJ.fromBufferAttribute(Z,$-1),OJ.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=EJ.distanceTo(OJ);J.setAttribute("lineDistance",new Z8(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(YJ.copy(Q.boundingSphere),YJ.applyMatrix4($),YJ.radius+=W,J.ray.intersectsSphere(YJ)===!1)return;A$.copy($).invert(),d9.copy(J.ray).applyMatrix4(A$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,H=this.isLineSegments?2:1,U=Q.index,G=Q.attributes.position;if(U!==null){let V=Math.max(0,Y.start),D=Math.min(U.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=H){let N=U.getX(O),F=U.getX(O+1),C=XJ(this,J,d9,K,N,F);if(C)Z.push(C)}if(this.isLineLoop){let O=U.getX(D-1),R=U.getX(V),N=XJ(this,J,d9,K,O,R);if(N)Z.push(N)}}else{let V=Math.max(0,Y.start),D=Math.min(G.count,Y.start+Y.count);for(let O=V,R=D-1;O<R;O+=H){let N=XJ(this,J,d9,K,O,O+1);if(N)Z.push(N)}if(this.isLineLoop){let O=XJ(this,J,d9,K,D-1,V);if(O)Z.push(O)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function XJ(J,Z,Q,$,W,Y){let X=J.geometry.attributes.position;if(EJ.fromBufferAttribute(X,W),OJ.fromBufferAttribute(X,Y),Q.distanceSqToSegment(EJ,OJ,_Z,I$)>$)return;_Z.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(_Z);if(H<Z.near||H>Z.far)return;return{distance:H,point:I$.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var k$=new A,w$=new A;class cZ extends BW{constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)k$.fromBufferAttribute(Z,$),w$.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+k$.distanceTo(w$);J.setAttribute("lineDistance",new Z8(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class TJ extends J6{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new X0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var T$=new O8,wZ=new X7,KJ=new N6,qJ=new A;class H7 extends I8{constructor(J=new M8,Z=new TJ){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(KJ.copy(Q.boundingSphere),KJ.applyMatrix4($),KJ.radius+=W,J.ray.intersectsSphere(KJ)===!1)return;T$.copy($).invert(),wZ.copy(J.ray).applyMatrix4(T$);let X=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=X*X,H=Q.index,q=Q.attributes.position;if(H!==null){let G=Math.max(0,Y.start),V=Math.min(H.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++){let R=H.getX(D);qJ.fromBufferAttribute(q,R),S$(qJ,R,K,$,J,Z,this)}}else{let G=Math.max(0,Y.start),V=Math.min(q.count,Y.start+Y.count);for(let D=G,O=V;D<O;D++)qJ.fromBufferAttribute(q,D),S$(qJ,D,K,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let X=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[X]=W}}}}}function S$(J,Z,Q,$,W,Y,X){let K=wZ.distanceSqToPoint(J);if(K<Q){let H=new A;wZ.closestPointToPoint(J,H),H.applyMatrix4($);let U=W.ray.origin.distanceTo(H);if(U<W.near||U>W.far)return;Y.push({distance:U,distanceToRay:Math.sqrt(K),point:H,index:Z,face:null,faceIndex:null,barycoord:null,object:X})}}class U7 extends Q5{constructor(J,Z,Q,$,W,Y,X,K,H){super(J,Z,Q,$,W,Y,X,K,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class h5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let X=0,K=W-1,H;while(X<=K)if($=Math.floor(X+(K-X)/2),H=Q[$]-Y,H<0)X=$+1;else if(H>0)K=$-1;else{K=$;break}if($=K,Q[$]===Y)return $/(W-1);let U=Q[$],G=Q[$+1]-U,V=(Y-U)/G;return($+V)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),X=this.getPoint(W),K=Z||(Y.isVector2?new $0:new A);return K.copy(X).sub(Y).normalize(),K}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new A,$=[],W=[],Y=[],X=new A,K=new O8;for(let V=0;V<=J;V++){let D=V/J;$[V]=this.getTangentAt(D,new A)}W[0]=new A,Y[0]=new A;let H=Number.MAX_VALUE,U=Math.abs($[0].x),q=Math.abs($[0].y),G=Math.abs($[0].z);if(U<=H)H=U,Q.set(1,0,0);if(q<=H)H=q,Q.set(0,1,0);if(G<=H)Q.set(0,0,1);X.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],X),Y[0].crossVectors($[0],W[0]);for(let V=1;V<=J;V++){if(W[V]=W[V-1].clone(),Y[V]=Y[V-1].clone(),X.crossVectors($[V-1],$[V]),X.length()>Number.EPSILON){X.normalize();let D=Math.acos(o8($[V-1].dot($[V]),-1,1));W[V].applyMatrix4(K.makeRotationAxis(X,D))}Y[V].crossVectors($[V],W[V])}if(Z===!0){let V=Math.acos(o8(W[0].dot(W[J]),-1,1));if(V/=J,$[0].dot(X.crossVectors(W[0],W[J]))>0)V=-V;for(let D=1;D<=J;D++)W[D].applyMatrix4(K.makeRotationAxis($[D],V*D)),Y[D].crossVectors($[D],W[D])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class SJ extends h5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,X=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=X,this.aRotation=K}getPoint(J,Z=new $0){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let X=this.aStartAngle+J*W,K=this.aX+this.xRadius*Math.cos(X),H=this.aY+this.yRadius*Math.sin(X);if(this.aRotation!==0){let U=Math.cos(this.aRotation),q=Math.sin(this.aRotation),G=K-this.aX,V=H-this.aY;K=G*U-V*q+this.aX,H=G*q+V*U+this.aY}return Q.set(K,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class _W extends SJ{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function nZ(){let J=0,Z=0,Q=0,$=0;function W(Y,X,K,H){J=Y,Z=K,Q=-3*Y+3*X-2*K-H,$=2*Y-2*X+K+H}return{initCatmullRom:function(Y,X,K,H,U){W(X,K,U*(K-Y),U*(H-X))},initNonuniformCatmullRom:function(Y,X,K,H,U,q,G){let V=(X-Y)/U-(K-Y)/(U+q)+(K-X)/q,D=(K-X)/q-(H-X)/(q+G)+(H-K)/G;V*=q,D*=q,W(X,K,V,D)},calc:function(Y){let X=Y*Y,K=X*Y;return J+Z*Y+Q*X+$*K}}}var HJ=new A,LZ=new nZ,CZ=new nZ,PZ=new nZ;class R6 extends h5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new A){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,X=Math.floor(Y),K=Y-X;if(this.closed)X+=X>0?0:(Math.floor(Math.abs(X)/W)+1)*W;else if(K===0&&X===W-1)X=W-2,K=1;let H,U;if(this.closed||X>0)H=$[(X-1)%W];else HJ.subVectors($[0],$[1]).add($[0]),H=HJ;let q=$[X%W],G=$[(X+1)%W];if(this.closed||X+2<W)U=$[(X+2)%W];else HJ.subVectors($[W-1],$[W-2]).add($[W-1]),U=HJ;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,D=Math.pow(H.distanceToSquared(q),V),O=Math.pow(q.distanceToSquared(G),V),R=Math.pow(G.distanceToSquared(U),V);if(O<0.0001)O=1;if(D<0.0001)D=O;if(R<0.0001)R=O;LZ.initNonuniformCatmullRom(H.x,q.x,G.x,U.x,D,O,R),CZ.initNonuniformCatmullRom(H.y,q.y,G.y,U.y,D,O,R),PZ.initNonuniformCatmullRom(H.z,q.z,G.z,U.z,D,O,R)}else if(this.curveType==="catmullrom")LZ.initCatmullRom(H.x,q.x,G.x,U.x,this.tension),CZ.initCatmullRom(H.y,q.y,G.y,U.y,this.tension),PZ.initCatmullRom(H.z,q.z,G.z,U.z,this.tension);return Q.set(LZ.calc(K),CZ.calc(K),PZ.calc(K)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new A().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function v$(J,Z,Q,$,W){let Y=($-Z)*0.5,X=(W-Q)*0.5,K=J*J,H=J*K;return(2*Q-2*$+Y+X)*H+(-3*Q+3*$-2*Y-X)*K+Y*J+Q}function fq(J,Z){let Q=1-J;return Q*Q*Z}function hq(J,Z){return 2*(1-J)*J*Z}function bq(J,Z){return J*J*Z}function r9(J,Z,Q,$){return fq(J,Z)+hq(J,Q)+bq(J,$)}function pq(J,Z){let Q=1-J;return Q*Q*Q*Z}function gq(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function uq(J,Z){return 3*(1-J)*J*J*Z}function mq(J,Z){return J*J*J*Z}function t9(J,Z,Q,$,W){return pq(J,Z)+gq(J,Q)+uq(J,$)+mq(J,W)}class sZ extends h5{constructor(J=new $0,Z=new $0,Q=new $0,$=new $0){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new $0){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(t9(J,$.x,W.x,Y.x,X.x),t9(J,$.y,W.y,Y.y,X.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class LW extends h5{constructor(J=new A,Z=new A,Q=new A,$=new A){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new A){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,X=this.v3;return Q.set(t9(J,$.x,W.x,Y.x,X.x),t9(J,$.y,W.y,Y.y,X.y),t9(J,$.z,W.z,Y.z,X.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class iZ extends h5{constructor(J=new $0,Z=new $0){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new $0){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new $0){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class CW extends h5{constructor(J=new A,Z=new A){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new A){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new A){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class oZ extends h5{constructor(J=new $0,Z=new $0,Q=new $0){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new $0){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(r9(J,$.x,W.x,Y.x),r9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class aZ extends h5{constructor(J=new A,Z=new A,Q=new A){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new A){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(r9(J,$.x,W.x,Y.x),r9(J,$.y,W.y,Y.y),r9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class rZ extends h5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new $0){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),X=W-Y,K=$[Y===0?Y:Y-1],H=$[Y],U=$[Y>$.length-2?$.length-1:Y+1],q=$[Y>$.length-3?$.length-1:Y+2];return Q.set(v$(X,K.x,H.x,U.x,q.x),v$(X,K.y,H.y,U.y,q.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new $0().fromArray($))}return this}}var RJ=Object.freeze({__proto__:null,ArcCurve:_W,CatmullRomCurve3:R6,CubicBezierCurve:sZ,CubicBezierCurve3:LW,EllipseCurve:SJ,LineCurve:iZ,LineCurve3:CW,QuadraticBezierCurve:oZ,QuadraticBezierCurve3:aZ,SplineCurve:rZ});class PW extends h5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new RJ[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,X=this.curves[W],K=X.getLength(),H=K===0?0:1-Y/K;return X.getPointAt(H,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],X=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,K=Y.getPoints(X);for(let H=0;H<K.length;H++){let U=K[H];if(Q&&Q.equals(U))continue;Z.push(U),Q=U}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new RJ[$.type]().fromJSON($))}return this}}class MJ extends PW{constructor(J){super();if(this.type="Path",this.currentPoint=new $0,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new iZ(this.currentPoint.clone(),new $0(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new oZ(this.currentPoint.clone(),new $0(J,Z),new $0(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let X=new sZ(this.currentPoint.clone(),new $0(J,Z),new $0(Q,$),new $0(W,Y));return this.curves.push(X),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new rZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let X=this.currentPoint.x,K=this.currentPoint.y;return this.absarc(J+X,Z+K,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,X,K){let H=this.currentPoint.x,U=this.currentPoint.y;return this.absellipse(J+H,Z+U,Q,$,W,Y,X,K),this}absellipse(J,Z,Q,$,W,Y,X,K){let H=new SJ(J,Z,Q,$,W,Y,X,K);if(this.curves.length>0){let q=H.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(H);let U=H.getPoint(1);return this.currentPoint.copy(U),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class M6 extends M8{constructor(J=[new $0(0,-0.5),new $0(0.5,0),new $0(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=o8($,0,Math.PI*2);let W=[],Y=[],X=[],K=[],H=[],U=1/Z,q=new A,G=new $0,V=new A,D=new A,O=new A,R=0,N=0;for(let F=0;F<=J.length-1;F++)switch(F){case 0:R=J[F+1].x-J[F].x,N=J[F+1].y-J[F].y,V.x=N*1,V.y=-R,V.z=N*0,O.copy(V),V.normalize(),K.push(V.x,V.y,V.z);break;case J.length-1:K.push(O.x,O.y,O.z);break;default:R=J[F+1].x-J[F].x,N=J[F+1].y-J[F].y,V.x=N*1,V.y=-R,V.z=N*0,D.copy(V),V.x+=O.x,V.y+=O.y,V.z+=O.z,V.normalize(),K.push(V.x,V.y,V.z),O.copy(D)}for(let F=0;F<=Z;F++){let C=Q+F*U*$,E=Math.sin(C),B=Math.cos(C);for(let S=0;S<=J.length-1;S++){q.x=J[S].x*E,q.y=J[S].y,q.z=J[S].x*B,Y.push(q.x,q.y,q.z),G.x=F/Z,G.y=S/(J.length-1),X.push(G.x,G.y);let _=K[3*S+0]*E,P=K[3*S+1],v=K[3*S+0]*B;H.push(_,P,v)}}for(let F=0;F<Z;F++)for(let C=0;C<J.length-1;C++){let E=C+F*J.length,B=E,S=E+J.length,_=E+J.length+1,P=E+1;W.push(B,S,P),W.push(_,P,S)}this.setIndex(W),this.setAttribute("position",new Z8(Y,3)),this.setAttribute("uv",new Z8(X,2)),this.setAttribute("normal",new Z8(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M6(J.points,J.segments,J.phiStart,J.phiLength)}}class b5 extends M6{constructor(J=1,Z=1,Q=4,$=8){let W=new MJ;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new b5(J.radius,J.length,J.capSegments,J.radialSegments)}}class G5 extends M8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],X=[],K=[],H=new A,U=new $0;Y.push(0,0,0),X.push(0,0,1),K.push(0.5,0.5);for(let q=0,G=3;q<=Z;q++,G+=3){let V=Q+q/Z*$;H.x=J*Math.cos(V),H.y=J*Math.sin(V),Y.push(H.x,H.y,H.z),X.push(0,0,1),U.x=(Y[G]/J+1)/2,U.y=(Y[G+1]/J+1)/2,K.push(U.x,U.y)}for(let q=1;q<=Z;q++)W.push(q,q+1,0);this.setIndex(W),this.setAttribute("position",new Z8(Y,3)),this.setAttribute("normal",new Z8(X,3)),this.setAttribute("uv",new Z8(K,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new G5(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class R8 extends M8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,X=0,K=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:X,thetaLength:K};let H=this;$=Math.floor($),W=Math.floor(W);let U=[],q=[],G=[],V=[],D=0,O=[],R=Q/2,N=0;if(F(),Y===!1){if(J>0)C(!0);if(Z>0)C(!1)}this.setIndex(U),this.setAttribute("position",new Z8(q,3)),this.setAttribute("normal",new Z8(G,3)),this.setAttribute("uv",new Z8(V,2));function F(){let E=new A,B=new A,S=0,_=(Z-J)/Q;for(let P=0;P<=W;P++){let v=[],M=P/W,z=M*(Z-J)+J;for(let T=0;T<=$;T++){let f=T/$,h=f*K+X,l=Math.sin(h),c=Math.cos(h);B.x=z*l,B.y=-M*Q+R,B.z=z*c,q.push(B.x,B.y,B.z),E.set(l,_,c).normalize(),G.push(E.x,E.y,E.z),V.push(f,1-M),v.push(D++)}O.push(v)}for(let P=0;P<$;P++)for(let v=0;v<W;v++){let M=O[v][P],z=O[v+1][P],T=O[v+1][P+1],f=O[v][P+1];if(J>0||v!==0)U.push(M,z,f),S+=3;if(Z>0||v!==W-1)U.push(z,T,f),S+=3}H.addGroup(N,S,0),N+=S}function C(E){let B=D,S=new $0,_=new A,P=0,v=E===!0?J:Z,M=E===!0?1:-1;for(let T=1;T<=$;T++)q.push(0,R*M,0),G.push(0,M,0),V.push(0.5,0.5),D++;let z=D;for(let T=0;T<=$;T++){let h=T/$*K+X,l=Math.cos(h),c=Math.sin(h);_.x=v*c,_.y=R*M,_.z=v*l,q.push(_.x,_.y,_.z),G.push(0,M,0),S.x=l*0.5+0.5,S.y=c*0.5*M+0.5,V.push(S.x,S.y),D++}for(let T=0;T<$;T++){let f=B+T,h=z+T;if(E===!0)U.push(h,h+1,f);else U.push(h+1,h,f);P+=3}H.addGroup(N,P,E===!0?1:2),N+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new R8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class B8 extends R8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,X=Math.PI*2){super(0,J,Z,Q,$,W,Y,X);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:X}}static fromJSON(J){return new B8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class V7 extends M8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(X($),H(Q),U(),this.setAttribute("position",new Z8(W,3)),this.setAttribute("normal",new Z8(W.slice(),3)),this.setAttribute("uv",new Z8(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function X(F){let C=new A,E=new A,B=new A;for(let S=0;S<Z.length;S+=3)V(Z[S+0],C),V(Z[S+1],E),V(Z[S+2],B),K(C,E,B,F)}function K(F,C,E,B){let S=B+1,_=[];for(let P=0;P<=S;P++){_[P]=[];let v=F.clone().lerp(E,P/S),M=C.clone().lerp(E,P/S),z=S-P;for(let T=0;T<=z;T++)if(T===0&&P===S)_[P][T]=v;else _[P][T]=v.clone().lerp(M,T/z)}for(let P=0;P<S;P++)for(let v=0;v<2*(S-P)-1;v++){let M=Math.floor(v/2);if(v%2===0)G(_[P][M+1]),G(_[P+1][M]),G(_[P][M]);else G(_[P][M+1]),G(_[P+1][M+1]),G(_[P+1][M])}}function H(F){let C=new A;for(let E=0;E<W.length;E+=3)C.x=W[E+0],C.y=W[E+1],C.z=W[E+2],C.normalize().multiplyScalar(F),W[E+0]=C.x,W[E+1]=C.y,W[E+2]=C.z}function U(){let F=new A;for(let C=0;C<W.length;C+=3){F.x=W[C+0],F.y=W[C+1],F.z=W[C+2];let E=R(F)/2/Math.PI+0.5,B=N(F)/Math.PI+0.5;Y.push(E,1-B)}D(),q()}function q(){for(let F=0;F<Y.length;F+=6){let C=Y[F+0],E=Y[F+2],B=Y[F+4],S=Math.max(C,E,B),_=Math.min(C,E,B);if(S>0.9&&_<0.1){if(C<0.2)Y[F+0]+=1;if(E<0.2)Y[F+2]+=1;if(B<0.2)Y[F+4]+=1}}}function G(F){W.push(F.x,F.y,F.z)}function V(F,C){let E=F*3;C.x=J[E+0],C.y=J[E+1],C.z=J[E+2]}function D(){let F=new A,C=new A,E=new A,B=new A,S=new $0,_=new $0,P=new $0;for(let v=0,M=0;v<W.length;v+=9,M+=6){F.set(W[v+0],W[v+1],W[v+2]),C.set(W[v+3],W[v+4],W[v+5]),E.set(W[v+6],W[v+7],W[v+8]),S.set(Y[M+0],Y[M+1]),_.set(Y[M+2],Y[M+3]),P.set(Y[M+4],Y[M+5]),B.copy(F).add(C).add(E).divideScalar(3);let z=R(B);O(S,M+0,F,z),O(_,M+2,C,z),O(P,M+4,E,z)}}function O(F,C,E,B){if(B<0&&F.x===1)Y[C]=F.x-1;if(E.x===0&&E.z===0)Y[C]=B/2/Math.PI+0.5}function R(F){return Math.atan2(F.z,-F.x)}function N(F){return Math.atan2(-F.y,Math.sqrt(F.x*F.x+F.z*F.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new V7(J.vertices,J.indices,J.radius,J.details)}}class vJ extends V7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=1/Q,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,-$,-Q,0,-$,Q,0,$,-Q,0,$,Q,0,-Q,0,-$,Q,0,-$,-Q,0,$,Q,0,$],Y=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,Y,J,Z);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new vJ(J.radius,J.detail)}}class z6 extends MJ{constructor(J){super(J);this.uuid=d5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new MJ().fromJSON($))}return this}}var lq={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=AW(J,0,W,Q,!0),X=[];if(!Y||Y.next===Y.prev)return X;let K,H,U,q,G,V,D;if($)Y=iq(J,Z,Y,Q);if(J.length>80*Q){K=U=J[0],H=q=J[1];for(let O=Q;O<W;O+=Q){if(G=J[O],V=J[O+1],G<K)K=G;if(V<H)H=V;if(G>U)U=G;if(V>q)q=V}D=Math.max(U-K,q-H),D=D!==0?32767/D:0}return Q7(Y,X,Q,K,H,D,0),X}};function AW(J,Z,Q,$,W){let Y,X;if(W===YH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)X=j$(Y,J[Y],J[Y+1],X);else for(Y=Q-$;Y>=Z;Y-=$)X=j$(Y,J[Y],J[Y+1],X);if(X&&jJ(X,X.next))W7(X),X=X.next;return X}function d6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(jJ(Q,Q.next)||x8(Q.prev,Q,Q.next)===0)){if(W7(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function Q7(J,Z,Q,$,W,Y,X){if(!J)return;if(!X&&Y)eq(J,$,W,Y);let K=J,H,U;while(J.prev!==J.next){if(H=J.prev,U=J.next,Y?cq(J,$,W,Y):dq(J)){Z.push(H.i/Q|0),Z.push(J.i/Q|0),Z.push(U.i/Q|0),W7(J),J=U.next,K=U.next;continue}if(J=U,J===K){if(!X)Q7(d6(J),Z,Q,$,W,Y,1);else if(X===1)J=nq(d6(J),Z,Q),Q7(J,Z,Q,$,W,Y,2);else if(X===2)sq(J,Z,Q,$,W,Y);break}}}function dq(J){let Z=J.prev,Q=J,$=J.next;if(x8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,X=$.x,K=Z.y,H=Q.y,U=$.y,q=W<Y?W<X?W:X:Y<X?Y:X,G=K<H?K<U?K:U:H<U?H:U,V=W>Y?W>X?W:X:Y>X?Y:X,D=K>H?K>U?K:U:H>U?H:U,O=$.next;while(O!==Z){if(O.x>=q&&O.x<=V&&O.y>=G&&O.y<=D&&z9(W,K,Y,H,X,U,O.x,O.y)&&x8(O.prev,O,O.next)>=0)return!1;O=O.next}return!0}function cq(J,Z,Q,$){let W=J.prev,Y=J,X=J.next;if(x8(W,Y,X)>=0)return!1;let K=W.x,H=Y.x,U=X.x,q=W.y,G=Y.y,V=X.y,D=K<H?K<U?K:U:H<U?H:U,O=q<G?q<V?q:V:G<V?G:V,R=K>H?K>U?K:U:H>U?H:U,N=q>G?q>V?q:V:G>V?G:V,F=TZ(D,O,Z,Q,$),C=TZ(R,N,Z,Q,$),E=J.prevZ,B=J.nextZ;while(E&&E.z>=F&&B&&B.z<=C){if(E.x>=D&&E.x<=R&&E.y>=O&&E.y<=N&&E!==W&&E!==X&&z9(K,q,H,G,U,V,E.x,E.y)&&x8(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,B.x>=D&&B.x<=R&&B.y>=O&&B.y<=N&&B!==W&&B!==X&&z9(K,q,H,G,U,V,B.x,B.y)&&x8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}while(E&&E.z>=F){if(E.x>=D&&E.x<=R&&E.y>=O&&E.y<=N&&E!==W&&E!==X&&z9(K,q,H,G,U,V,E.x,E.y)&&x8(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(B&&B.z<=C){if(B.x>=D&&B.x<=R&&B.y>=O&&B.y<=N&&B!==W&&B!==X&&z9(K,q,H,G,U,V,B.x,B.y)&&x8(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function nq(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!jJ(W,Y)&&IW(W,$,$.next,Y)&&$7(W,Y)&&$7(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),W7($),W7($.next),$=J=Y;$=$.next}while($!==J);return d6($)}function sq(J,Z,Q,$,W,Y){let X=J;do{let K=X.next.next;while(K!==X.prev){if(X.i!==K.i&&QH(X,K)){let H=kW(X,K);X=d6(X,X.next),H=d6(H,H.next),Q7(X,Z,Q,$,W,Y,0),Q7(H,Z,Q,$,W,Y,0);return}K=K.next}X=X.next}while(X!==J)}function iq(J,Z,Q,$){let W=[],Y,X,K,H,U;for(Y=0,X=Z.length;Y<X;Y++){if(K=Z[Y]*$,H=Y<X-1?Z[Y+1]*$:J.length,U=AW(J,K,H,$,!1),U===U.next)U.steiner=!0;W.push(ZH(U))}W.sort(oq);for(Y=0;Y<W.length;Y++)Q=aq(W[Y],Q);return Q}function oq(J,Z){return J.x-Z.x}function aq(J,Z){let Q=rq(J,Z);if(!Q)return Z;let $=kW(Q,J);return d6($,$.next),d6(Q,Q.next)}function rq(J,Z){let Q=Z,$=-1/0,W,Y=J.x,X=J.y;do{if(X<=Q.y&&X>=Q.next.y&&Q.next.y!==Q.y){let V=Q.x+(X-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(V<=Y&&V>$){if($=V,W=Q.x<Q.next.x?Q:Q.next,V===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let K=W,H=W.x,U=W.y,q=1/0,G;Q=W;do{if(Y>=Q.x&&Q.x>=H&&Y!==Q.x&&z9(X<U?Y:$,X,H,U,X<U?$:Y,X,Q.x,Q.y)){if(G=Math.abs(X-Q.y)/(Y-Q.x),$7(Q,J)&&(G<q||G===q&&(Q.x>W.x||Q.x===W.x&&tq(W,Q))))W=Q,q=G}Q=Q.next}while(Q!==K);return W}function tq(J,Z){return x8(J.prev,J,Z.prev)<0&&x8(Z.next,J,J.next)<0}function eq(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=TZ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,JH(W)}function JH(J){let Z,Q,$,W,Y,X,K,H,U=1;do{Q=J,J=null,Y=null,X=0;while(Q){X++,$=Q,K=0;for(Z=0;Z<U;Z++)if(K++,$=$.nextZ,!$)break;H=U;while(K>0||H>0&&$){if(K!==0&&(H===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,K--;else W=$,$=$.nextZ,H--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,U*=2}while(X>1);return J}function TZ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function ZH(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function z9(J,Z,Q,$,W,Y,X,K){return(W-X)*(Z-K)>=(J-X)*(Y-K)&&(J-X)*($-K)>=(Q-X)*(Z-K)&&(Q-X)*(Y-K)>=(W-X)*($-K)}function QH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!$H(J,Z)&&($7(J,Z)&&$7(Z,J)&&WH(J,Z)&&(x8(J.prev,J,Z.prev)||x8(J,Z.prev,Z))||jJ(J,Z)&&x8(J.prev,J,J.next)>0&&x8(Z.prev,Z,Z.next)>0)}function x8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function jJ(J,Z){return J.x===Z.x&&J.y===Z.y}function IW(J,Z,Q,$){let W=VJ(x8(J,Z,Q)),Y=VJ(x8(J,Z,$)),X=VJ(x8(Q,$,J)),K=VJ(x8(Q,$,Z));if(W!==Y&&X!==K)return!0;if(W===0&&UJ(J,Q,Z))return!0;if(Y===0&&UJ(J,$,Z))return!0;if(X===0&&UJ(Q,J,$))return!0;if(K===0&&UJ(Q,Z,$))return!0;return!1}function UJ(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function VJ(J){return J>0?1:J<0?-1:0}function $H(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&IW(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function $7(J,Z){return x8(J.prev,J,J.next)<0?x8(J,Z,J.next)>=0&&x8(J,J.prev,Z)>=0:x8(J,Z,J.prev)<0||x8(J,J.next,Z)<0}function WH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function kW(J,Z){let Q=new SZ(J.i,J.x,J.y),$=new SZ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function j$(J,Z,Q,$){let W=new SZ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function W7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function SZ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function YH(J,Z,Q,$){let W=0;for(let Y=Z,X=Q-$;Y<Q;Y+=$)W+=(J[X]-J[Y])*(J[Y+1]+J[X+1]),X=Y;return W}class G6{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return G6.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];x$(J),y$(Q,J);let Y=J.length;Z.forEach(x$);for(let K=0;K<Z.length;K++)$.push(Y),Y+=Z[K].length,y$(Q,Z[K]);let X=lq.triangulate(Q,$);for(let K=0;K<X.length;K+=3)W.push(X.slice(K,K+3));return W}}function x$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function y$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class G7 extends M8{constructor(J=new z6([new $0(0.5,0.5),new $0(-0.5,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let X=0,K=J.length;X<K;X++){let H=J[X];Y(H)}this.setAttribute("position",new Z8($,3)),this.setAttribute("uv",new Z8(W,2)),this.computeVertexNormals();function Y(X){let K=[],H=Z.curveSegments!==void 0?Z.curveSegments:12,U=Z.steps!==void 0?Z.steps:1,q=Z.depth!==void 0?Z.depth:1,G=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,V=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,D=Z.bevelSize!==void 0?Z.bevelSize:V-0.1,O=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,N=Z.extrudePath,F=Z.UVGenerator!==void 0?Z.UVGenerator:XH,C,E=!1,B,S,_,P;if(N)C=N.getSpacedPoints(U),E=!0,G=!1,B=N.computeFrenetFrames(U,!1),S=new A,_=new A,P=new A;if(!G)R=0,V=0,D=0,O=0;let v=X.extractPoints(H),M=v.shape,z=v.holes;if(!G6.isClockWise(M)){M=M.reverse();for(let D0=0,P0=z.length;D0<P0;D0++){let y=z[D0];if(G6.isClockWise(y))z[D0]=y.reverse()}}let f=G6.triangulateShape(M,z),h=M;for(let D0=0,P0=z.length;D0<P0;D0++){let y=z[D0];M=M.concat(y)}function l(D0,P0,y){if(!P0)console.error("THREE.ExtrudeGeometry: vec does not exist");return D0.clone().addScaledVector(P0,y)}let c=M.length,r=f.length;function V0(D0,P0,y){let x0,z0,u0,R0=D0.x-P0.x,Q0=D0.y-P0.y,H0=y.x-D0.x,Y0=y.y-D0.y,j=R0*R0+Q0*Q0,L=R0*Y0-Q0*H0;if(Math.abs(L)>Number.EPSILON){let m=Math.sqrt(j),e=Math.sqrt(H0*H0+Y0*Y0),Z0=P0.x-Q0/m,J0=P0.y+R0/m,g0=y.x-Y0/e,w0=y.y+H0/e,I0=((g0-Z0)*Y0-(w0-J0)*H0)/(R0*Y0-Q0*H0);x0=Z0+R0*I0-D0.x,z0=J0+Q0*I0-D0.y;let e0=x0*x0+z0*z0;if(e0<=2)return new $0(x0,z0);else u0=Math.sqrt(e0/2)}else{let m=!1;if(R0>Number.EPSILON){if(H0>Number.EPSILON)m=!0}else if(R0<-Number.EPSILON){if(H0<-Number.EPSILON)m=!0}else if(Math.sign(Q0)===Math.sign(Y0))m=!0;if(m)x0=-Q0,z0=R0,u0=Math.sqrt(j);else x0=R0,z0=Q0,u0=Math.sqrt(j/2)}return new $0(x0/u0,z0/u0)}let o=[];for(let D0=0,P0=h.length,y=P0-1,x0=D0+1;D0<P0;D0++,y++,x0++){if(y===P0)y=0;if(x0===P0)x0=0;o[D0]=V0(h[D0],h[y],h[x0])}let q0=[],L0,n0=o.concat();for(let D0=0,P0=z.length;D0<P0;D0++){let y=z[D0];L0=[];for(let x0=0,z0=y.length,u0=z0-1,R0=x0+1;x0<z0;x0++,u0++,R0++){if(u0===z0)u0=0;if(R0===z0)R0=0;L0[x0]=V0(y[x0],y[u0],y[R0])}q0.push(L0),n0=n0.concat(L0)}for(let D0=0;D0<R;D0++){let P0=D0/R,y=V*Math.cos(P0*Math.PI/2),x0=D*Math.sin(P0*Math.PI/2)+O;for(let z0=0,u0=h.length;z0<u0;z0++){let R0=l(h[z0],o[z0],x0);h0(R0.x,R0.y,-y)}for(let z0=0,u0=z.length;z0<u0;z0++){let R0=z[z0];L0=q0[z0];for(let Q0=0,H0=R0.length;Q0<H0;Q0++){let Y0=l(R0[Q0],L0[Q0],x0);h0(Y0.x,Y0.y,-y)}}}let o0=D+O;for(let D0=0;D0<c;D0++){let P0=G?l(M[D0],n0[D0],o0):M[D0];if(!E)h0(P0.x,P0.y,0);else _.copy(B.normals[0]).multiplyScalar(P0.x),S.copy(B.binormals[0]).multiplyScalar(P0.y),P.copy(C[0]).add(_).add(S),h0(P.x,P.y,P.z)}for(let D0=1;D0<=U;D0++)for(let P0=0;P0<c;P0++){let y=G?l(M[P0],n0[P0],o0):M[P0];if(!E)h0(y.x,y.y,q/U*D0);else _.copy(B.normals[D0]).multiplyScalar(y.x),S.copy(B.binormals[D0]).multiplyScalar(y.y),P.copy(C[D0]).add(_).add(S),h0(P.x,P.y,P.z)}for(let D0=R-1;D0>=0;D0--){let P0=D0/R,y=V*Math.cos(P0*Math.PI/2),x0=D*Math.sin(P0*Math.PI/2)+O;for(let z0=0,u0=h.length;z0<u0;z0++){let R0=l(h[z0],o[z0],x0);h0(R0.x,R0.y,q+y)}for(let z0=0,u0=z.length;z0<u0;z0++){let R0=z[z0];L0=q0[z0];for(let Q0=0,H0=R0.length;Q0<H0;Q0++){let Y0=l(R0[Q0],L0[Q0],x0);if(!E)h0(Y0.x,Y0.y,q+y);else h0(Y0.x,Y0.y+C[U-1].y,C[U-1].x+y)}}}K0(),M0();function K0(){let D0=$.length/3;if(G){let P0=0,y=c*P0;for(let x0=0;x0<r;x0++){let z0=f[x0];A0(z0[2]+y,z0[1]+y,z0[0]+y)}P0=U+R*2,y=c*P0;for(let x0=0;x0<r;x0++){let z0=f[x0];A0(z0[0]+y,z0[1]+y,z0[2]+y)}}else{for(let P0=0;P0<r;P0++){let y=f[P0];A0(y[2],y[1],y[0])}for(let P0=0;P0<r;P0++){let y=f[P0];A0(y[0]+c*U,y[1]+c*U,y[2]+c*U)}}Q.addGroup(D0,$.length/3-D0,0)}function M0(){let D0=$.length/3,P0=0;c0(h,P0),P0+=h.length;for(let y=0,x0=z.length;y<x0;y++){let z0=z[y];c0(z0,P0),P0+=z0.length}Q.addGroup(D0,$.length/3-D0,1)}function c0(D0,P0){let y=D0.length;while(--y>=0){let x0=y,z0=y-1;if(z0<0)z0=D0.length-1;for(let u0=0,R0=U+R*2;u0<R0;u0++){let Q0=c*u0,H0=c*(u0+1),Y0=P0+x0+Q0,j=P0+z0+Q0,L=P0+z0+H0,m=P0+x0+H0;i0(Y0,j,L,m)}}}function h0(D0,P0,y){K.push(D0),K.push(P0),K.push(y)}function A0(D0,P0,y){W8(D0),W8(P0),W8(y);let x0=$.length/3,z0=F.generateTopUV(Q,$,x0-3,x0-2,x0-1);a0(z0[0]),a0(z0[1]),a0(z0[2])}function i0(D0,P0,y,x0){W8(D0),W8(P0),W8(x0),W8(P0),W8(y),W8(x0);let z0=$.length/3,u0=F.generateSideWallUV(Q,$,z0-6,z0-3,z0-2,z0-1);a0(u0[0]),a0(u0[1]),a0(u0[3]),a0(u0[1]),a0(u0[2]),a0(u0[3])}function W8(D0){$.push(K[D0*3+0]),$.push(K[D0*3+1]),$.push(K[D0*3+2])}function a0(D0){W.push(D0.x),W.push(D0.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return KH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let X=Z[J.shapes[W]];Q.push(X)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new RJ[$.type]().fromJSON($);return new G7(Q,J.options)}}var XH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],X=Z[Q*3+1],K=Z[$*3],H=Z[$*3+1],U=Z[W*3],q=Z[W*3+1];return[new $0(Y,X),new $0(K,H),new $0(U,q)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let X=Z[Q*3],K=Z[Q*3+1],H=Z[Q*3+2],U=Z[$*3],q=Z[$*3+1],G=Z[$*3+2],V=Z[W*3],D=Z[W*3+1],O=Z[W*3+2],R=Z[Y*3],N=Z[Y*3+1],F=Z[Y*3+2];if(Math.abs(K-q)<Math.abs(X-U))return[new $0(X,1-H),new $0(U,1-G),new $0(V,1-O),new $0(R,1-F)];else return[new $0(K,1-H),new $0(q,1-G),new $0(D,1-O),new $0(N,1-F)]}};function KH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class xJ extends V7{constructor(J=1,Z=0){let Q=(1+Math.sqrt(5))/2,$=[-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,0,0,-1,Q,0,1,Q,0,-1,-Q,0,1,-Q,Q,0,-1,Q,0,1,-Q,0,-1,-Q,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super($,W,J,Z);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new xJ(J.radius,J.detail)}}class s6 extends V7{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new s6(J.radius,J.detail)}}class B6 extends M8{constructor(J=0.5,Z=1,Q=32,$=1,W=0,Y=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:Z,thetaSegments:Q,phiSegments:$,thetaStart:W,thetaLength:Y},Q=Math.max(3,Q),$=Math.max(1,$);let X=[],K=[],H=[],U=[],q=J,G=(Z-J)/$,V=new A,D=new $0;for(let O=0;O<=$;O++){for(let R=0;R<=Q;R++){let N=W+R/Q*Y;V.x=q*Math.cos(N),V.y=q*Math.sin(N),K.push(V.x,V.y,V.z),H.push(0,0,1),D.x=(V.x/Z+1)/2,D.y=(V.y/Z+1)/2,U.push(D.x,D.y)}q+=G}for(let O=0;O<$;O++){let R=O*(Q+1);for(let N=0;N<Q;N++){let F=N+R,C=F,E=F+Q+1,B=F+Q+2,S=F+1;X.push(C,E,S),X.push(E,B,S)}}this.setIndex(X),this.setAttribute("position",new Z8(K,3)),this.setAttribute("normal",new Z8(H,3)),this.setAttribute("uv",new Z8(U,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B6(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class yJ extends M8{constructor(J=new z6([new $0(0,0.5),new $0(-0.5,-0.5),new $0(0.5,-0.5)]),Z=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:Z};let Q=[],$=[],W=[],Y=[],X=0,K=0;if(Array.isArray(J)===!1)H(J);else for(let U=0;U<J.length;U++)H(J[U]),this.addGroup(X,K,U),X+=K,K=0;this.setIndex(Q),this.setAttribute("position",new Z8($,3)),this.setAttribute("normal",new Z8(W,3)),this.setAttribute("uv",new Z8(Y,2));function H(U){let q=$.length/3,G=U.extractPoints(Z),V=G.shape,D=G.holes;if(G6.isClockWise(V)===!1)V=V.reverse();for(let R=0,N=D.length;R<N;R++){let F=D[R];if(G6.isClockWise(F)===!0)D[R]=F.reverse()}let O=G6.triangulateShape(V,D);for(let R=0,N=D.length;R<N;R++){let F=D[R];V=V.concat(F)}for(let R=0,N=V.length;R<N;R++){let F=V[R];$.push(F.x,F.y,0),W.push(0,0,1),Y.push(F.x,F.y)}for(let R=0,N=O.length;R<N;R++){let F=O[R],C=F[0]+q,E=F[1]+q,B=F[2]+q;Q.push(C,E,B),K+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes;return qH(Z,J)}static fromJSON(J,Z){let Q=[];for(let $=0,W=J.shapes.length;$<W;$++){let Y=Z[J.shapes[$]];Q.push(Y)}return new yJ(Q,J.curveSegments)}}function qH(J,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,$=J.length;Q<$;Q++){let W=J[Q];Z.shapes.push(W.uuid)}else Z.shapes.push(J.uuid);return Z}class s0 extends M8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,X=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:X},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let K=Math.min(Y+X,Math.PI),H=0,U=[],q=new A,G=new A,V=[],D=[],O=[],R=[];for(let N=0;N<=Q;N++){let F=[],C=N/Q,E=0;if(N===0&&Y===0)E=0.5/Z;else if(N===Q&&K===Math.PI)E=-0.5/Z;for(let B=0;B<=Z;B++){let S=B/Z;q.x=-J*Math.cos($+S*W)*Math.sin(Y+C*X),q.y=J*Math.cos(Y+C*X),q.z=J*Math.sin($+S*W)*Math.sin(Y+C*X),D.push(q.x,q.y,q.z),G.copy(q).normalize(),O.push(G.x,G.y,G.z),R.push(S+E,1-C),F.push(H++)}U.push(F)}for(let N=0;N<Q;N++)for(let F=0;F<Z;F++){let C=U[N][F+1],E=U[N][F],B=U[N+1][F],S=U[N+1][F+1];if(N!==0||Y>0)V.push(C,E,S);if(N!==Q-1||K<Math.PI)V.push(E,B,S)}this.setIndex(V),this.setAttribute("position",new Z8(D,3)),this.setAttribute("normal",new Z8(O,3)),this.setAttribute("uv",new Z8(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new s0(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class F8 extends M8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],X=[],K=[],H=[],U=new A,q=new A,G=new A;for(let V=0;V<=Q;V++)for(let D=0;D<=$;D++){let O=D/$*W,R=V/Q*Math.PI*2;q.x=(J+Z*Math.cos(R))*Math.cos(O),q.y=(J+Z*Math.cos(R))*Math.sin(O),q.z=Z*Math.sin(R),X.push(q.x,q.y,q.z),U.x=J*Math.cos(O),U.y=J*Math.sin(O),G.subVectors(q,U).normalize(),K.push(G.x,G.y,G.z),H.push(D/$),H.push(V/Q)}for(let V=1;V<=Q;V++)for(let D=1;D<=$;D++){let O=($+1)*V+D-1,R=($+1)*(V-1)+D-1,N=($+1)*(V-1)+D,F=($+1)*V+D;Y.push(O,R,F),Y.push(R,N,F)}this.setIndex(Y),this.setAttribute("position",new Z8(X,3)),this.setAttribute("normal",new Z8(K,3)),this.setAttribute("uv",new Z8(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new F8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class C9 extends M8{constructor(J=new aZ(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),Z=64,Q=1,$=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:Z,radius:Q,radialSegments:$,closed:W};let Y=J.computeFrenetFrames(Z,W);this.tangents=Y.tangents,this.normals=Y.normals,this.binormals=Y.binormals;let X=new A,K=new A,H=new $0,U=new A,q=[],G=[],V=[],D=[];O(),this.setIndex(D),this.setAttribute("position",new Z8(q,3)),this.setAttribute("normal",new Z8(G,3)),this.setAttribute("uv",new Z8(V,2));function O(){for(let C=0;C<Z;C++)R(C);R(W===!1?Z:0),F(),N()}function R(C){U=J.getPointAt(C/Z,U);let E=Y.normals[C],B=Y.binormals[C];for(let S=0;S<=$;S++){let _=S/$*Math.PI*2,P=Math.sin(_),v=-Math.cos(_);K.x=v*E.x+P*B.x,K.y=v*E.y+P*B.y,K.z=v*E.z+P*B.z,K.normalize(),G.push(K.x,K.y,K.z),X.x=U.x+Q*K.x,X.y=U.y+Q*K.y,X.z=U.z+Q*K.z,q.push(X.x,X.y,X.z)}}function N(){for(let C=1;C<=Z;C++)for(let E=1;E<=$;E++){let B=($+1)*(C-1)+(E-1),S=($+1)*C+(E-1),_=($+1)*C+E,P=($+1)*(C-1)+E;D.push(B,S,P),D.push(S,_,P)}}function F(){for(let C=0;C<=Z;C++)for(let E=0;E<=$;E++)H.x=C/Z,H.y=E/$,V.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new C9(new RJ[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class tZ extends h8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class k0 extends J6{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new X0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new c5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function GJ(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function HH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class F7{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let X=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===X)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let X=Z[1];if(J<X)Q=2,W=X;for(let K=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===K)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let X=Q+Y>>>1;if(J<Z[X])Y=X;else Q=X+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class wW extends F7{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,X=$[W],K=$[Y];if(X===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,X=2*Z-Q;break;case 2402:W=$.length-2,X=Z+$[W]-$[W+1];break;default:W=J,X=Q}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,K=2*Q-Z;break;case 2402:Y=1,K=Q+$[1]-$[0];break;default:Y=J-1,K=Z}let H=(Q-Z)*0.5,U=this.valueSize;this._weightPrev=H/(Z-X),this._weightNext=H/(K-Q),this._offsetPrev=W*U,this._offsetNext=Y*U}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,H=K-X,U=this._offsetPrev,q=this._offsetNext,G=this._weightPrev,V=this._weightNext,D=(Q-Z)/($-Z),O=D*D,R=O*D,N=-G*R+2*G*O-G*D,F=(1+G)*R+(-1.5-2*G)*O+(-0.5+G)*D+1,C=(-1-V)*R+(1.5+V)*O+0.5*D,E=V*R-V*O;for(let B=0;B!==X;++B)W[B]=N*Y[U+B]+F*Y[H+B]+C*Y[K+B]+E*Y[q+B];return W}}class TW extends F7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=J*X,H=K-X,U=(Q-Z)/($-Z),q=1-U;for(let G=0;G!==X;++G)W[G]=Y[H+G]*q+Y[K+G]*U;return W}}class SW extends F7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class n5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=GJ(Z,this.TimeBufferType),this.values=GJ(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:GJ(J.times,Array),values:GJ(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new SW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new TW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new wW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let X=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*X,Y*X)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let X=0;X!==W;X++){let K=Q[X];if(typeof K==="number"&&isNaN(K)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,X,K),J=!1;break}if(Y!==null&&Y>K){console.error("THREE.KeyframeTrack: Out of order keys.",this,X,K,Y),J=!1;break}Y=K}if($!==void 0){if(HH($))for(let X=0,K=$.length;X!==K;++X){let H=$[X];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,X,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let X=1;X<W;++X){let K=!1,H=J[X],U=J[X+1];if(H!==U&&(X!==1||H!==J[0]))if(!$){let q=X*Q,G=q-Q,V=q+Q;for(let D=0;D!==Q;++D){let O=Z[q+D];if(O!==Z[G+D]||O!==Z[V+D]){K=!0;break}}}else K=!0;if(K){if(X!==Y){J[Y]=J[X];let q=X*Q,G=Y*Q;for(let V=0;V!==Q;++V)Z[G+V]=Z[q+V]}++Y}}if(W>0){J[Y]=J[W];for(let X=W*Q,K=Y*Q,H=0;H!==Q;++H)Z[K+H]=Z[X+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}n5.prototype.TimeBufferType=Float32Array;n5.prototype.ValueBufferType=Float32Array;n5.prototype.DefaultInterpolation=2301;class P9 extends n5{constructor(J,Z,Q){super(J,Z,Q)}}P9.prototype.ValueTypeName="bool";P9.prototype.ValueBufferType=Array;P9.prototype.DefaultInterpolation=2300;P9.prototype.InterpolantFactoryMethodLinear=void 0;P9.prototype.InterpolantFactoryMethodSmooth=void 0;class vW extends n5{}vW.prototype.ValueTypeName="color";class jW extends n5{}jW.prototype.ValueTypeName="number";class xW extends F7{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,X=this.valueSize,K=(Q-Z)/($-Z),H=J*X;for(let U=H+X;H!==U;H+=4)e5.slerpFlat(W,0,Y,H-X,Y,H,K);return W}}class eZ extends n5{InterpolantFactoryMethodLinear(J){return new xW(this.times,this.values,this.getValueSize(),J)}}eZ.prototype.ValueTypeName="quaternion";eZ.prototype.InterpolantFactoryMethodSmooth=void 0;class A9 extends n5{constructor(J,Z,Q){super(J,Z,Q)}}A9.prototype.ValueTypeName="string";A9.prototype.ValueBufferType=Array;A9.prototype.DefaultInterpolation=2300;A9.prototype.InterpolantFactoryMethodLinear=void 0;A9.prototype.InterpolantFactoryMethodSmooth=void 0;class yW extends n5{}yW.prototype.ValueTypeName="vector";class fW{constructor(J,Z,Q){let $=this,W=!1,Y=0,X=0,K=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(U){if(X++,W===!1){if($.onStart!==void 0)$.onStart(U,Y,X)}W=!0},this.itemEnd=function(U){if(Y++,$.onProgress!==void 0)$.onProgress(U,Y,X);if(Y===X){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(U){if($.onError!==void 0)$.onError(U)},this.resolveURL=function(U){if(K)return K(U);return U},this.setURLModifier=function(U){return K=U,this},this.addHandler=function(U,q){return H.push(U,q),this},this.removeHandler=function(U){let q=H.indexOf(U);if(q!==-1)H.splice(q,2);return this},this.getHandler=function(U){for(let q=0,G=H.length;q<G;q+=2){let V=H[q],D=H[q+1];if(V.global)V.lastIndex=0;if(V.test(U))return D}return null}}}var UH=new fW;class hW{constructor(J){this.manager=J!==void 0?J:UH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}hW.DEFAULT_MATERIAL_NAME="__DEFAULT";class fJ extends I8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new X0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class JQ extends fJ{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(I8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var AZ=new O8,f$=new A,h$=new A;class ZQ{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $0(512,512),this.map=null,this.mapPass=null,this.matrix=new O8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new AJ,this._frameExtents=new $0(1,1),this._viewportCount=1,this._viewports=[new L8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;f$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(f$),h$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(h$),Z.updateMatrixWorld(),AZ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(AZ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(AZ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var b$=new O8,c9=new A,IZ=new A;class bW extends ZQ{constructor(){super(new H5(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new $0(4,2),this._viewportCount=6,this._viewports=[new L8(2,1,1,1),new L8(0,1,1,1),new L8(3,1,1,1),new L8(1,1,1,1),new L8(3,0,1,1),new L8(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();c9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(c9),IZ.copy(Q.position),IZ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(IZ),Q.updateMatrixWorld(),$.makeTranslation(-c9.x,-c9.y,-c9.z),b$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(b$)}}class p5 extends fJ{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new bW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class pW extends ZQ{constructor(){super(new K7(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class QQ extends fJ{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(I8.DEFAULT_UP),this.updateMatrix(),this.target=new I8,this.shadow=new pW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class D7{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=p$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=p$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function p$(){return performance.now()}var $Q="\\[\\]\\.:\\/",VH=new RegExp("["+$Q+"]","g"),WQ="[^"+$Q+"]",GH="[^"+$Q.replace("\\.","")+"]",FH=/((?:WC+[\/:])*)/.source.replace("WC",WQ),DH=/(WCOD+)?/.source.replace("WCOD",GH),NH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",WQ),EH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",WQ),OH=new RegExp("^"+FH+DH+NH+EH+"$"),RH=["material","materials","bones","map"];class gW{constructor(J,Z,Q){let $=Q||_8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class _8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||_8.parseTrackName(Z),this.node=_8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new _8(J,Z,Q);else return new _8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(VH,"")}static parseTrackName(J){let Z=OH.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(RH.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let X=W[Y];if(X.name===Z||X.uuid===Z)return X;let K=Q(X.children);if(K)return K}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=_8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let H=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===H){H=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let X=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)X=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)X=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}K=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))K=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][X]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_8.Composite=gW;_8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_8.prototype.GetterByBindingType=[_8.prototype._getValue_direct,_8.prototype._getValue_array,_8.prototype._getValue_arrayElement,_8.prototype._getValue_toArray];_8.prototype.SetterByBindingTypeAndVersioning=[[_8.prototype._setValue_direct,_8.prototype._setValue_direct_setNeedsUpdate,_8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_array,_8.prototype._setValue_array_setNeedsUpdate,_8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_arrayElement,_8.prototype._setValue_arrayElement_setNeedsUpdate,_8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_8.prototype._setValue_fromArray,_8.prototype._setValue_fromArray_setNeedsUpdate,_8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _U=new Float32Array(1);var g$=new O8;class YQ{constructor(J,Z,Q=0,$=1/0){this.ray=new X7(J,Z),this.near=Q,this.far=$,this.camera=null,this.layers=new PJ,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Z){this.ray.set(J,Z)}setFromCamera(J,Z){if(Z.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Z.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Z).sub(this.ray.origin).normalize(),this.camera=Z;else if(Z.isOrthographicCamera)this.ray.origin.set(J.x,J.y,(Z.near+Z.far)/(Z.near-Z.far)).unproject(Z),this.ray.direction.set(0,0,-1).transformDirection(Z.matrixWorld),this.camera=Z;else console.error("THREE.Raycaster: Unsupported camera type: "+Z.type)}setFromXRController(J){return g$.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g$),this}intersectObject(J,Z=!0,Q=[]){return vZ(J,this,Q,Z),Q.sort(u$),Q}intersectObjects(J,Z=!0,Q=[]){for(let $=0,W=J.length;$<W;$++)vZ(J[$],this,Q,Z);return Q.sort(u$),Q}}function u$(J,Z){return J.distance-Z.distance}function vZ(J,Z,Q,$){let W=!0;if(J.layers.test(Z.layers)){if(J.raycast(Z,Q)===!1)W=!1}if(W===!0&&$===!0){let Y=J.children;for(let X=0,K=Y.length;X<K;X++)vZ(Y[X],Z,Q,!0)}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var hJ={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class A5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var MH=new K7(-1,1,1,-1,0,1);class uW extends M8{constructor(){super();this.setAttribute("position",new Z8([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Z8([0,2,0,0,2,0],2))}}var zH=new uW;class i6{constructor(J){this._mesh=new s(zH,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,MH)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class N7 extends A5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof h8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=E6.clone(J.uniforms),this.material=new h8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new i6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bJ extends A5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,X;if(this.inverse)Y=0,X=1;else Y=1,X=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(X),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class XQ extends A5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class KQ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new $0);this._width=Q.width,this._height=Q.height,Z=new $5(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:F6}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new N7(hJ),this.copyPass.material.blending=l$,this.clock=new D7}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let X=this.renderer.getContext(),K=this.renderer.state.buffers.stencil;K.setFunc(X.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),K.setFunc(X.EQUAL,1,4294967295)}this.swapBuffers()}if(bJ!==void 0){if(Y instanceof bJ)Q=!0;else if(Y instanceof XQ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new $0);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qQ extends A5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new X0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var mW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new X0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class o6 extends A5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new $0(J.x,J.y):new $0(256,256),this.clearColor=new X0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new $5(W,Y,{type:F6}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let q=0;q<this.nMips;q++){let G=new $5(W,Y,{type:F6});G.texture.name="UnrealBloomPass.h"+q,G.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(G);let V=new $5(W,Y,{type:F6});V.texture.name="UnrealBloomPass.v"+q,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),W=Math.round(W/2),Y=Math.round(Y/2)}let X=mW;this.highPassUniforms=E6.clone(X.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new h8({uniforms:this.highPassUniforms,vertexShader:X.vertexShader,fragmentShader:X.fragmentShader}),this.separableBlurMaterials=[];let K=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let q=0;q<this.nMips;q++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(K[q])),this.separableBlurMaterials[q].uniforms.invSize.value=new $0(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let U=hJ;this.copyUniforms=E6.clone(U.uniforms),this.blendMaterial=new h8({uniforms:this.copyUniforms,vertexShader:U.vertexShader,fragmentShader:U.fragmentShader,blending:a8,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new X0,this.oldClearAlpha=1,this.basic=new U8,this.fsQuad=new i6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new $0(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let X=this.renderTargetBright;for(let K=0;K<this.nMips;K++)this.fsQuad.material=this.separableBlurMaterials[K],this.separableBlurMaterials[K].uniforms.colorTexture.value=X.texture,this.separableBlurMaterials[K].uniforms.direction.value=o6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[K]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[K].uniforms.colorTexture.value=this.renderTargetsHorizontal[K].texture,this.separableBlurMaterials[K].uniforms.direction.value=o6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[K]),J.clear(),this.fsQuad.render(J),X=this.renderTargetsVertical[K];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new h8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new $0(0.5,0.5)},direction:{value:new $0(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(J){return new h8({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}o6.BlurDirectionX=new $0(1,0);o6.BlurDirectionY=new $0(0,1);var lW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class HQ extends A5{constructor(){super();let J=lW;this.uniforms=E6.clone(J.uniforms),this.material=new tZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new i6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},N8.getTransfer(this._outputColorSpace)===o$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===d$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===c$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===n$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===BJ)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===s$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===i$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class UQ extends q7{constructor(){super();let J=new C8;J.deleteAttribute("uv");let Z=new k0({side:zJ}),Q=new k0,$=new p5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new s(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new s(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let X=new s(J,Q);X.position.set(-5.607,-0.754,-0.758),X.rotation.set(0,0.994,0),X.scale.set(1.97,1.534,3.955),this.add(X);let K=new s(J,Q);K.position.set(6.167,0.857,7.803),K.rotation.set(0,0.561,0),K.scale.set(3.927,6.285,3.687),this.add(K);let H=new s(J,Q);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let U=new s(J,Q);U.position.set(2.291,-0.756,-2.621),U.rotation.set(0,-0.286,0),U.scale.set(1.546,1.552,1.496),this.add(U);let q=new s(J,Q);q.position.set(-2.193,-0.369,-5.547),q.rotation.set(0,0.516,0),q.scale.set(3.875,3.487,2.986),this.add(q);let G=new s(J,I9(50));G.position.set(-16.116,14.37,8.208),G.scale.set(0.1,2.428,2.739),this.add(G);let V=new s(J,I9(50));V.position.set(-16.109,18.021,-8.207),V.scale.set(0.1,2.425,2.751),this.add(V);let D=new s(J,I9(17));D.position.set(14.904,12.198,-1.832),D.scale.set(0.15,4.265,6.331),this.add(D);let O=new s(J,I9(43));O.position.set(-0.462,8.89,14.52),O.scale.set(4.38,5.441,0.088),this.add(O);let R=new s(J,I9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let N=new s(J,I9(100));N.position.set(0,20,0),N.scale.set(1,0.1,1),this.add(N)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function I9(J){let Z=new U8;return Z.color.setScalar(J),Z}function E7(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},X={},K=J[0].morphTargetsRelative,H=new M8,U=0;for(let q=0;q<J.length;++q){let G=J[q],V=0;if(Q!==(G.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let D in G.attributes){if(!$.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+'. All geometries must have compatible attributes; make sure "'+D+'" attribute exists among all geometries, or in none of them.'),null;if(Y[D]===void 0)Y[D]=[];Y[D].push(G.attributes[D]),V++}if(V!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". Make sure all geometries have the same number of attributes."),null;if(K!==G.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let D in G.morphAttributes){if(!W.has(D))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+".  .morphAttributes must be consistent throughout all geometries."),null;if(X[D]===void 0)X[D]=[];X[D].push(G.morphAttributes[D])}if(Z){let D;if(Q)D=G.index.count;else if(G.attributes.position!==void 0)D=G.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+q+". The geometry must have either an index or a position attribute"),null;H.addGroup(U,D,q),U+=D}}if(Q){let q=0,G=[];for(let V=0;V<J.length;++V){let D=J[V].index;for(let O=0;O<D.count;++O)G.push(D.getX(O)+q);q+=J[V].attributes.position.count}H.setIndex(G)}for(let q in Y){let G=dW(Y[q]);if(!G)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" attribute."),null;H.setAttribute(q,G)}for(let q in X){let G=X[q][0].length;if(G===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[q]=[];for(let V=0;V<G;++V){let D=[];for(let R=0;R<X[q].length;++R)D.push(X[q][R][V]);let O=dW(D);if(!O)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+q+" morphAttribute."),null;H.morphAttributes[q].push(O)}}return H}function dW(J){let Z,Q,$,W=-1,Y=0;for(let U=0;U<J.length;++U){let q=J[U];if(Z===void 0)Z=q.array.constructor;if(Z!==q.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=q.itemSize;if(Q!==q.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=q.normalized;if($!==q.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=q.gpuType;if(W!==q.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=q.count*Q}let X=new Z(Y),K=new S8(X,Q,$),H=0;for(let U=0;U<J.length;++U){let q=J[U];if(q.isInterleavedBufferAttribute){let G=H/Q;for(let V=0,D=q.count;V<D;V++)for(let O=0;O<Q;O++){let R=q.getComponent(V,O);K.setComponent(V+G,O,R)}}else X.set(q.array,H);H+=q.count*Q}if(W!==void 0)K.gpuType=W;return K}var BH=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function g5(J,Z){let Q=Math.hypot(J,Z),$=BH(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function Q6(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function U5(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let X=new U7(Y);if(W)X.colorSpace=LJ;if(X.anisotropy=8,$)X.wrapS=X.wrapT=_J,X.repeat.set($,$);return X}var VQ="'Jua', 'Gowun Dodum', sans-serif";function O7(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let X=document.createElement("canvas").getContext("2d");X.font=`64px ${VQ}`;let H=Math.ceil(X.measureText(J).width)+72,U=112,q=U5(H,U,(O)=>{O.fillStyle=Q,O.strokeStyle=$,O.lineWidth=5,O.beginPath(),O.roundRect(4,4,H-8,U-8,(U-8)/2),O.fill(),O.stroke(),O.font=`64px ${VQ}`,O.fillStyle=Z,O.textAlign="center",O.textBaseline="middle",O.fillText(J,H/2,U/2+4)}),G=new Z6({map:q,color:new X0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),V=new O6(G),D=0.0078*W;return V.scale.set(H*D,U*D,1),V.renderOrder=10,V}function cW(J,Z="#5b3a22",Q="#ffe7b0"){return U5(512,128,($,W,Y)=>{let X=$.createLinearGradient(0,0,0,Y);X.addColorStop(0,Z),X.addColorStop(1,gJ(Z,-0.35)),$.fillStyle=X,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let K=0;K<6;K++)$.beginPath(),$.moveTo(0,20+K*18),$.bezierCurveTo(W*0.3,14+K*18,W*0.6,28+K*18,W,18+K*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${VQ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function gJ(J,Z){let Q=new X0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var pJ;function a6(){if(pJ)return pJ;return pJ=U5(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),pJ}var u8=Math.PI*2,z7=Math.PI/180,L6=(J,Z)=>new A(Math.cos(J*z7)*Z,0,Math.sin(J*z7)*Z),FQ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},GQ=new Map;function E0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!GQ.has(Q))GQ.set(Q,new k0({color:J,roughness:0.85,...Z}));return GQ.get(Q)}var P8={};function _H(){P8.plank=U5(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=Q6(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let X=0;X<4;X++){J.beginPath();let K=W*32+5+$()*22;J.moveTo(K,0),J.bezierCurveTo(K+4,Q*0.3,K-4,Q*0.6,K+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),P8.brick=U5(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=Q6(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let X=Y*64+W%2*32,K=150+Math.floor($()*70);J.fillStyle=`rgb(${K},${K-8},${K-12})`,J.beginPath(),J.roundRect(X+3,W*32+3,58,26,6),J.fill()}}),P8.cobble=U5(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=Q6(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let X=30+$()*26,K=105+Math.floor($()*50);J.fillStyle=`rgb(${K-10},${K-4},${K+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,X-6,36,12),J.fill(),Y+=X}}for(let W=0;W<160;W++){let Y=$()*Z,X=$()*Q,K=10+$()*46,H=J.createRadialGradient(Y,X,0,Y,X,K);H.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),H.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=H,J.fillRect(Y-K,X-K,K*2,K*2)}},{repeat:9}),P8.snowBump=U5(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=Q6(9),Y=[];for(let K=0;K<289;K++)Y.push(W());let X=(K,H)=>Y[H%16*17+K%16];for(let K=0;K<Q;K++)for(let H=0;H<Z;H++){let U=H/Z*16,q=K/Q*16,G=Math.floor(U),V=Math.floor(q),D=U-G,O=q-V,R=D*D*(3-2*D),N=O*O*(3-2*O),F=(X(G,V)*(1-R)+X(G+1,V)*R)*(1-N)+(X(G,V+1)*(1-R)+X(G+1,V+1)*R)*N,C=Math.floor((F*0.8+W()*0.2)*255),E=(K*Z+H)*4;$.data[E]=$.data[E+1]=$.data[E+2]=C,$.data[E+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class B7{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new X0}add(J,Z){this.pos.push(J.clone()),this.base.push(new X0(Z)),this.phase.push(Math.random()*u8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new s0(this.size,10,8),$=new n6(Q,new U8({color:16777215}),this.pos.length),W=new I8;return this.pos.forEach((Y,X)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(X,W.matrix),$.setColorAt(X,this.base[X].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var C6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function m0(J,Z,Q,$,W=0,Y=0,X=0,K){let H=new s(new C8(J,Z,Q),$);return H.position.set(W,Y,X),K?.add(H),H}function X8(J,Z,Q,$,W,Y=0,X=0,K=0,H){let U=new s(new R8(J,Z,Q,$),W);return U.position.set(Y,X,K),H?.add(U),U}function b8(J,Z,Q=0,$=0,W=0,Y,X=16){let K=new s(new s0(J,X,Math.max(8,X*0.75)),Z);return K.position.set(Q,$,W),Y?.add(K),K}function LH(){let J={uTime:{value:0},uDemon:{value:0}},Z=new h8({uniforms:J,side:zJ,depthWrite:!1,fog:!1,vertexShader:`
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
      }`}),Q=new s(new s0(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function CH(J){let Z=new E5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,g5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new k0({color:"#dfe7f6",roughness:0.92,bumpMap:P8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new s(Z,$);return W.receiveShadow=!0,W}function PH(){let J=U5(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new k0({map:P8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new s(new G5(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function M7(J,Z,Q,$,W=0.28,Y=["#123f24","#18532f","#1f663a","#2a7444"],X="#e4ecf8"){let K=new B8(J,Z,30,4),H=K.attributes.position;for(let R=0;R<H.count;R++){let N=H.getX(R),F=H.getY(R),C=H.getZ(R);if(Math.hypot(N,C)<0.0001)continue;let E=FQ(Math.round(N*100)/100+Q,Math.round(F*100)/100,Math.round(C*100)/100),B=1+(E-0.5)*0.2;if(F<-Z/2+0.001)B+=0.1,F-=E*Z*0.16;H.setXYZ(R,N*B,F,C*B)}let U=K.toNonIndexed(),q=U.attributes.position.count,G=new Float32Array(q*3),V=Y.map((R)=>new X0(R)),D=new X0(X),O=U.attributes.position;for(let R=0;R<q/3;R++){let F=((O.getY(R*3)+O.getY(R*3+1)+O.getY(R*3+2))/3+Z/2)/Z,C=$()<W*(0.5+F)?D:V[Math.floor($()*V.length)];for(let E=0;E<3;E++)G.set([C.r,C.g,C.b],(R*3+E)*3)}return U.setAttribute("color",new S8(G,3)),U.computeVertexNormals(),U}function AH(J,Z){let Q=J.index?J.toNonIndexed():J,$=new X0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new S8(W,3)),Q}function IH(J){let Z=new S0,Q=Q6(7),$=new k0({vertexColors:!0,flatShading:!0,roughness:0.8});X8(0.7,1,3,14,E0("#4a2f1d",{map:P8.plank}),0,1.5,0,Z),X8(2.2,2.5,1.2,24,E0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new s(new F8(2.25,0.12,8,40),E0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let E=0;E<7;E++){let B=6.6-E*0.84,S=4.4-E*0.24,_=2.2+E*2.25,P=new s(M7(B,S,E*3.1,Q),$);P.position.y=_+S/2,Z.add(P),Y.push({R:B,H:S,yb:_})}let X=Y[6].yb+Y[6].H,K=new s0(0.3,20,14),H=new k0({metalness:0.85,roughness:0.16}),U=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],q=new n6(K,H,150),G=new I8;for(let E=0;E<q.count;E++){let B=Y[Math.floor(Q()*Y.length)],S=0.06+Q()*0.6,_=Q()*u8,P=B.R*(1-S)*1.05+0.12;G.position.set(Math.cos(_)*P,B.yb+S*B.H-0.15,Math.sin(_)*P),G.scale.setScalar(0.75+Q()*0.6),G.updateMatrix(),q.setMatrixAt(E,G.matrix),q.setColorAt(E,new X0(U[E%U.length]))}q.castShadow=!0,Z.add(q);let V=360;for(let E=0;E<V;E++){let B=E/V,S=2.6+B*(X-3.2),_=Y.reduce((z,T)=>S>=T.yb?T:z,Y[0]),P=Math.min(0.95,(S-_.yb)/_.H),v=_.R*(1-P)*1.06+0.2,M=B*u8*8.5;J.add(new A(Math.cos(M)*v,S,Math.sin(M)*v),C6[E%C6.length])}let D=new z6;for(let E=0;E<10;E++){let B=E%2?0.55:1.35,S=E/10*u8+Math.PI/2;E?D.lineTo(Math.cos(S)*B,Math.sin(S)*B):D.moveTo(Math.cos(S)*B,Math.sin(S)*B)}let O=new G7(D,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});O.center();let R=new s(O,new k0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=X+0.9,R.userData.dynamic=!0,Z.add(R);let N=new O6(new Z6({map:a6(),color:new X0(0.9,0.65,0.3),blending:a8,depthWrite:!1,transparent:!0}));N.scale.setScalar(4.5),N.position.y=X+0.9,Z.add(N);let F=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let E=0;E<14;E++){let B=E/14*u8+Q()*0.3,S=3+Q()*1.6,_=0.55+Q()*0.55,P=new S0,v=F[E%F.length];m0(_,_*0.85,_,E0(v,{roughness:0.55}),0,_*0.425,0,P);let M=E0(v==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});m0(_+0.02,_*0.86,0.1,M,0,_*0.425,0,P),m0(0.1,_*0.86,_+0.02,M,0,_*0.425,0,P);let z=new s(new F8(0.13,0.05,6,12),M);if(z.position.y=_*0.85+0.08,P.add(z),P.position.set(Math.cos(B)*S,1.2,Math.sin(B)*S),S>4)P.position.y=0;P.rotation.y=Q()*u8,Z.add(P)}let C=new p5("#ffb867",90,34,2);return C.position.set(0,7,0),Z.add(C),{group:Z,star:R,top:X,light:C}}function DQ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:X,wallLen:K}){let H=new S0,U=Math.tan(Q),q=Z/Math.cos(Q),G=$;$=X?G-(Z-X)*U:G;let V=E0("#eef3fb",{roughness:1});for(let D of[1,-1]){let O=new S0;O.position.set(0,$+Z/2*U,D*Z/2),O.rotation.x=D*Q,m0(J,0.14,q+0.05,W,0,0,0,O),m0(J+0.06,0.2,q+0.1,V,0,0.16,0,O);let R=new s(new R8(0.14,0.14,J+0.06,10),V);R.rotation.z=Math.PI/2,R.position.set(0,0.1,D*q/2),O.add(R),H.add(O)}if(Y){let D=new z6;D.moveTo(-X,0),D.lineTo(X,0),D.lineTo(0,X*U),D.closePath();let O=new G7(D,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let N=new s(O,Y);N.rotation.y=Math.PI/2,N.position.set(R>0?K/2-0.14:-K/2,G,0),H.add(N)}}return{group:H,ridgeY:$+Z*U,eave:$}}var kH=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function wH(J){return U5(512,96,(Z,Q,$)=>{let Y=Q/10;for(let X=0;X<10;X++)Z.fillStyle=X%2?"#f6efe2":J,Z.fillRect(X*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(X*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function TH(J,Z,Q){let $=new S0,W=4.6,Y=3,X=2.8,K=E0("#6b4428",{map:P8.plank}),H=E0(gJ(Z,0.05),{map:P8.plank}),U=E0("#3b2616",{map:P8.plank});m0(4.6,0.2,3,U,0,0.1,0,$),m0(4.6,2.8,0.15,H,0,1.4,-1.425,$);for(let _ of[1,-1])m0(0.15,2.8,3,H,_*2.2249999999999996,1.4,0,$);m0(4.3,1.05,0.7,K,0,0.525,1.15,$),m0(4.5,0.08,0.86,U,0,1.09,1.15,$);for(let _ of[1.5,2.1])m0(3.9999999999999996,0.06,0.35,U,0,_,-1.2,$);let q=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let _=0;_<18;_++){let P=E0(q[Math.floor(Q()*q.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),v=_>=7,M=-1.6999999999999997+Q()*3.3999999999999995,z=v?_%2?1.53:2.13:1.13,T=v?-1.2:1.15+(Q()-0.5)*0.4,f=Q(),h=0.12+Q()*0.12;if(f<0.4)m0(h*1.4,h*1.4,h*1.4,P,M,z+h*0.7,T,$);else if(f<0.75)b8(h,P,M,z+h,T,$,12);else X8(h*0.7,h*0.7,h*2,10,P,M,z+h,T,$)}let G=new s(new E5(4.1,1.4),E0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));G.position.set(0,1.8,-1.34),$.add(G),b8(0.14,E0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let V=1.95,D=28*z7,O=DQ({len:5.3,half:V,pitch:D,eaveY:2.8,roofMat:E0(gJ(Z,-0.25),{map:P8.plank}),gableMat:H,wallHalf:1.5,wallLen:4.6});$.add(O.group);let R=new s(new E5(5.199999999999999,0.55),new k0({map:wH(Z),alphaTest:0.5,side:v8,roughness:0.8})),N=O.eave;R.position.set(0,N-0.3,V-0.02),$.add(R);let F=Array(6).fill(U),C=cW(J);F[4]=new k0({map:C,emissive:"#ffffff",emissiveMap:C,emissiveIntensity:0.35,roughness:0.7});let E=new s(new C8(3.1,0.75,0.1),F);E.position.set(0,O.ridgeY+0.45,0.15),$.add(E);for(let _ of[1,-1])m0(0.08,0.5,0.08,U,_*1.2,O.ridgeY+0.05,0.15,$);let B=[],S=[];for(let _=0;_<=14;_++){let P=_/14,v=-2.5999999999999996+P*5.199999999999999;B.push({p:new A(v,N-0.08-Math.sin(P*Math.PI*3)**2*0.14,V+0.06),c:C6[_%3===0?0:_%C6.length]})}for(let _=0;_<22;_++){let P=-2.5999999999999996+Q()*5.199999999999999;S.push({p:new A(P,N+0.02,-V-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:B,icicles:S,lamp:new A(0,2.3,0.6)}}var nW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function R7(J,Z,Q,$,W,Y,X=0){let K=new S0,H=new s(new E5(J,Z),E0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));K.add(H);let U=E0("#f1ead9",{roughness:0.7});m0(J+0.16,0.08,0.1,U,0,Z/2+0.04,0.02,K),m0(J+0.3,0.1,0.22,E0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,K),m0(0.08,Z,0.1,U,-J/2-0.04,0,0.02,K),m0(0.08,Z,0.1,U,J/2+0.04,0,0.02,K),m0(0.05,Z,0.06,U,0,0,0.02,K),m0(J,0.05,0.06,U,0,0,0.02,K),K.position.set($,W,Y),K.rotation.y=X,Q.add(K)}function SH(J,Z){let Q=new S0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,X=nW[Z%nW.length],K=E0(X,{map:P8.plank});if(m0($,Y,W,K,0,Y/2,0,Q),m0($+0.3,0.5,W+0.3,E0("#5d5f6e",{map:P8.brick}),0,0.25,0,Q),J()<0.5){let P=E0("#3b2616");m0($+0.04,0.16,0.06,P,0,Y*0.55,W/2+0.03,Q);for(let v of[1,-1])m0(0.16,Y,0.06,P,v*($/2-0.08),Y/2,W/2+0.03,Q)}let H=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],U=(34+J()*10)*z7,q=$/2+0.4,G=DQ({len:W+0.6,half:q,pitch:U,eaveY:Y,roofMat:E0(H,{map:P8.plank,roughness:0.7}),gableMat:K,wallHalf:$/2,wallLen:W});G.group.rotation.y=Math.PI/2,Q.add(G.group);let V=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];m0(1,1.9,0.12,E0(V,{map:P8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),b8(0.06,E0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let D=new s(new F8(0.28,0.09,8,20),E0("#1d5e33",{roughness:0.9}));D.position.set(0,2.05,W/2+0.14),Q.add(D),m0(0.16,0.12,0.06,E0("#c8102e"),0,1.8,W/2+0.2,Q),b8(0.11,E0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let O=Math.min(Y-1,2);if($>4.6)R7(0.85,1,Q,-$/2+0.95,O,W/2+0.01),R7(0.85,1,Q,$/2-0.95,O,W/2+0.01);else R7(0.7,0.9,Q,-$/2+0.75,O,W/2+0.01);if(Y>4.2)R7(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let P of[1,-1])R7(0.8,1,Q,P*($/2+0.01),O,0,P*Math.PI/2);let R=(J()-0.5)*$*0.4,N=-W/4,F=G.ridgeY+0.6;m0(0.6,F-Y+0.5,0.6,E0("#7a4a3a",{map:P8.brick}),R,Y-0.5+(F-Y+0.5)/2,N,Q),m0(0.72,0.18,0.72,E0("#eef3fb",{roughness:1}),R,F+0.1,N,Q);let C=[],E=[],B=W/2+0.3+0.02,S=G.ridgeY,_=J()<0.5;for(let P=0;P<=20;P++){let v=P/20,M=-q+v*q*2,z=G.eave+(q-Math.abs(M))*Math.tan(U)+0.22;C.push({p:new A(M,z,B),c:_?"#ffc46b":C6[P%C6.length]})}for(let P of[1,-1])for(let v=0;v<16;v++)E.push({p:new A(P*(q+0.02),G.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:C,icicles:E,w:$,d:W,ridge:S}}function vH(){let J=new S0,Z=E0("#1e2230",{metalness:0.6,roughness:0.45});X8(0.28,0.34,0.4,12,Z,0,0.2,0,J),X8(0.07,0.11,3.6,10,Z,0,2,0,J),m0(0.42,0.06,0.42,Z,0,3.8,0,J),m0(0.36,0.55,0.36,E0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])m0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new s(new B8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),b8(0.07,Z,0,4.78,0,J,8),m0(0.3,0.18,0.06,E0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new s(new F8(0.22,0.07,6,16),E0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function jH(J){let Z=new S0,Q=E0("#f2f6fc",{roughness:0.95});b8(0.95,Q,0,0.8,0,Z,24),b8(0.68,Q,0,2,0,Z,24),b8(0.48,Q,0,2.95,0,Z,24);let $=E0("#141414",{roughness:0.4});for(let K of[1,-1])b8(0.06,$,K*0.16,3.05,0.42,Z,8);for(let K=0;K<3;K++)b8(0.07,$,0,1.75+K*0.28,0.66-Math.abs(K-1)*0.04,Z,8);let W=new s(new B8(0.07,0.45,10),E0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=E0("#1b1b22",{roughness:0.5});X8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),X8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),X8(0.345,0.345,0.1,20,E0("#c8102e"),0,3.45,0,Z);let X=new s(new F8(0.5,0.12,8,24),E0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));X.rotation.x=Math.PI/2,X.position.y=2.5,Z.add(X);for(let K of[1,-1]){let H=X8(0.03,0.04,1.1,6,E0("#4a2f1d"),K*0.9,2.2,0,Z);H.rotation.z=K*-1}return Z}function xH(){let J=new S0,Z=E0("#c41e2e",{roughness:0.35,metalness:0.2});X8(0.08,0.1,1,10,E0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),m0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new s(new R8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),m0(0.5,0.06,0.04,E0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),m0(0.92,0.12,0.72,E0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),m0(0.42,0.28,0.03,E0("#fff6e4"),0,1.35,0.36,J),J}function yH(){let J=new S0,Z=E0("#5a361f",{map:P8.plank,roughness:0.6});m0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])m0(0.1,1,0.1,Z,Y*1.1,0.5,X*0.45,J);m0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let X=m0(0.4,0.03,0.28,E0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);X.rotation.y=Y*0.37%0.6-0.3}X8(0.08,0.1,0.16,10,E0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=X8(0.01,0.05,0.6,6,E0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,X8(0.12,0.16,0.05,12,E0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),X8(0.02,0.02,0.45,6,E0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new s(new B8(0.2,0.22,16,1,!0),E0("#2d7d46",{side:v8,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),b8(0.07,E0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),m0(0.7,0.08,0.7,Z,0,0.6,-1,J),m0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,X]of[[1,1],[1,-1],[-1,1],[-1,-1]])m0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+X*0.3,J);X8(0.08,0.1,3.2,8,E0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let X=X8(0.105,0.105,0.2,8,E0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);X.rotation.y=Y}b8(0.16,E0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=m0(1.3,0.32,0.06,E0("#7a2a2a",{map:P8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function fH(){let J=new S0,Z=E0("#8a8fa0",{map:P8.brick,roughness:0.9,side:v8}),Q=new s(new R8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new s(new F8(1.45,0.16,8,32),E0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new s(new G5(1.35,32),E0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=E0("#5a361f",{map:P8.plank});for(let K of[1,-1])m0(0.16,2.6,0.16,Y,K*1.3,1.3,0,J);m0(2.9,0.12,0.12,Y,0,2.3,0,J);let X=DQ({len:3.3,half:1.3,pitch:35*z7,eaveY:2.5,roofMat:E0("#7a2a2a",{map:P8.plank})});return J.add(X.group),X8(0.25,0.2,0.35,12,E0("#6b4428",{map:P8.plank}),0.4,1.6,0,J),J}function hH(){let J=new S0,Z=E0("#5a361f",{map:P8.plank});for(let Y of[1,-1])m0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);m0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let X=Y/12;Q.push(new $0(0.12+Math.pow(X,2.2)*0.62+(X>0.92?0.06:0),0.9-X*0.9))}let $=new s(new M6(Q,32),E0("#e8b64a",{metalness:1,roughness:0.22,side:v8}));$.position.y=2.45,J.add($),b8(0.12,E0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),m0(0.6,0.2,0.08,E0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=_7(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function _7(J){let Z=new S0,Q=E0("#8a5a36",{roughness:0.9}),$=E0("#d9bf9a",{roughness:0.9}),W=new s(new b5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[H,U]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])X8(0.06,0.05,0.85,8,Q,H,0.45,U,Z);let Y=X8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,b8(0.24,Q,0.92,1.75,0,Z,14),b8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),b8(0.07,J?E0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):E0("#222"),1.3,1.72,0,Z,10);let K=E0("#d9c7a6",{roughness:0.7});for(let H of[1,-1]){let U=X8(0.03,0.04,0.55,6,K,0.85,2.15,H*0.14,Z);U.rotation.x=H*0.4;let q=X8(0.025,0.03,0.3,6,K,0.95,2.3,H*0.24,Z);q.rotation.z=-0.8}return b8(0.09,$,-0.75,1.25,0,Z,8),Z}function bH(){let J=new S0;m0(1.5,0.8,1.1,E0("#6b4428",{map:P8.plank}),0,0.4,0,J),m0(1.56,0.12,1.16,E0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=X8(0.09,0.09,1,10,E0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new s(new B8(0.11,0.25,10),E0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function pH(){let J=new S0,Z=new s(new s0(0.85,20,16),E0("#8a1c24",{roughness:0.9}));Z.scale.set(1,1.15,1),Z.position.y=0.9,J.add(Z);let Q=X8(0.25,0.45,0.4,14,E0("#8a1c24",{roughness:0.9}),0,1.95,0,J);Q.rotation.z=0.1;let $=new s(new F8(0.27,0.06,8,16),E0("#e8b64a",{metalness:0.8,roughness:0.3}));$.rotation.x=Math.PI/2,$.position.y=1.85,J.add($);let W=["#2d7d46","#2559c9","#e8b64a","#f2f2f2"];for(let Y=0;Y<4;Y++){let X=0.35+Y%2*0.15,K=m0(X,X,X,E0(W[Y],{roughness:0.5}),Math.cos(Y*1.7)*1.1,X/2,Math.sin(Y*1.7)*1.1,J);K.rotation.y=Y,m0(X+0.02,X+0.02,0.06,E0("#c8102e"),K.position.x,X/2,K.position.z,J).rotation.y=Y}return J}function gH(){let J=new S0,Z=E0("#f2f6fc",{roughness:0.95}),Q=new s(new s0(1,20,12,0,Math.PI*2,0,Math.PI/2),Z);Q.scale.set(1.2,0.45,1),J.add(Q);for(let Y=0;Y<9;Y++){let X=Y<5?0:Y<8?1:2,K=Y/(X===0?5:3)*Math.PI*2,H=X===0?0.42:X===1?0.22:0;b8(0.2,Z,Math.cos(K)*H,0.5+X*0.3,Math.sin(K)*H,J,12)}let $=X8(0.3,0.24,0.5,14,E0("#2559c9",{roughness:0.4,metalness:0.3}),1.1,0.25,0.3,J);$.rotation.z=0.15,X8(0.06,0.08,2.2,8,E0("#5a361f"),-1,1.1,0,J);let W=new s(new G5(0.45,28),new k0({map:U5(128,128,(Y)=>{["#c8102e","#f6efe2","#c8102e","#ffd36b"].forEach((X,K)=>{Y.fillStyle=X,Y.beginPath(),Y.arc(64,64,62-K*16,0,Math.PI*2),Y.fill()})}),side:v8}));return W.position.set(-1,2.2,0.08),J.add(W),J}function uH(){let J=new S0,Z=E0("#eef3fb",{roughness:0.95});for(let $=0;$<3;$++)for(let W=0;W<4-$;W++){let Y=m0(0.55,0.4,0.45,Z,(W-(3-$)/2)*0.58,0.2+$*0.4,0,J);Y.rotation.y=W%2?0.05:-0.05}X8(0.03,0.03,2.4,6,E0("#5a361f"),0.9,1.2,-0.1,J);let Q=new s(new E5(0.6,0.38),E0("#c8102e",{side:v8}));Q.position.set(1.2,2.2,-0.1),J.add(Q);for(let $=0;$<5;$++)b8(0.16,Z,-0.6+$*0.3,0.16,0.45+$%2*0.12,J,10);return J}function mH(J){let Z=new S0;Z.userData.dynamic=!0;let Q=new k0({vertexColors:!0,flatShading:!0,roughness:0.75,emissive:"#ff3010",emissiveIntensity:0}),$=new U8({color:new X0(3.2,0.5,0.08)}),W=new k0({color:"#e3d6b8",roughness:0.45}),Y=new k0({color:"#2a1a14",roughness:0.4}),X=new k0({color:"#1e130c",roughness:0.9,flatShading:!0}),K=new U8({color:new X0(7,0.6,0.1)}),H=new U8({color:new X0(4.5,1.4,0.2)});X8(1.2,1.7,3,12,X,0,1.5,0,Z);let U=[];for(let z=0;z<7;z++){let T=6.6-z*0.84,f=4.4-z*0.24,h=2.2+z*2.25,l=new s(M7(T,f,z*5.7+40,J,0.3,["#0b100c","#121a10","#1a120c","#20100a"],"#5a1206"),Q);l.position.y=h+f/2,l.castShadow=!0,Z.add(l);let c=new s(new B8(T*0.86,f*0.92,14),$);c.position.y=h+f/2-0.1,Z.add(c),U.push({R:T,H:f,yb:h})}let q=U[6].yb+U[6].H,G=(z)=>U.reduce((T,f)=>z>=f.yb&&z<=f.yb+f.H?Math.max(T,f.R*(1-(z-f.yb)/f.H)):T,0.5),V=(z,T,f=0.15)=>Math.sqrt(Math.max(0.05,G(T)**2-z*z))+f,D=new S0;Z.add(D);let O=[];for(let z of[1,-1]){let T=new s(new s0(0.42,16,12),K);T.scale.set(1.25,0.55,0.5),T.position.set(z*0.95,12.3,V(z*0.95,12.3,0.05)),T.rotation.z=z*-0.25,D.add(T),O.push(T);let f=m0(1.5,0.28,0.5,X,z*1,12.95,V(z*1,12.95,0.1),D);f.rotation.z=z*0.5}let R=new S0;R.position.set(0,9.9,V(0,9.9,0.1)),D.add(R);let N=new s(new G5(1.15,24),new U8({color:new X0(1.8,0.12,0.02)}));N.scale.y=0.55,R.add(N);for(let z=0;z<7;z++){let T=-0.9+z*0.3,f=new s(new B8(0.11,0.4,6),W);if(f.rotation.x=Math.PI,f.position.set(T,0.45-Math.abs(T)*0.15,0.05),R.add(f),z%2===0){let h=new s(new B8(0.1,0.32,6),W);h.position.set(T+0.15,-0.45+Math.abs(T)*0.15,0.05),R.add(h)}}let F=new A(0,1,0);for(let z of[1,-1]){let f=new R6([new A(z*1.1,15.2,0),new A(z*2.5,16.3,0.1),new A(z*3.6,18.1,-0.3),new A(z*3.7,20.1,-1),new A(z*2.9,21.4,-1.7),new A(z*2,21.8,-2.2)]).getPoints(18);for(let h=0;h<f.length-1;h++){let l=f[h],c=f[h+1],r=0.5*(1-h/f.length)+0.06,V0=0.5*(1-(h+1)/f.length)+0.06,o=l.distanceTo(c),q0=new s(new R8(V0,r,o*1.05,10),h>f.length-5?Y:W);q0.position.copy(l).lerp(c,0.5),q0.quaternion.setFromUnitVectors(F,c.clone().sub(l).normalize()),q0.castShadow=!0,Z.add(q0)}}let C=[];for(let z=0;z<8;z++){let T=z/8*u8,f=new s(new B8(0.22,1.1,8),H);f.position.set(Math.cos(T)*0.75,q+0.5,Math.sin(T)*0.75),f.rotation.set(Math.sin(T)*0.35,0,-Math.cos(T)*0.35),f.userData.phase=z*1.7,Z.add(f),C.push(f)}let E=new s(new F8(0.85,0.12,8,24),new k0({color:"#3a2a1a",metalness:0.9,roughness:0.35}));E.rotation.x=Math.PI/2,E.position.y=q,Z.add(E);let B=[];for(let z of[1,-1]){let T=new S0;T.position.set(z*4.1,7.6,0.3),Z.add(T);let f=X8(0.32,0.5,3.6,8,X,z*1.6,-0.6,0,T);f.rotation.z=z*1.2;let h=new S0;h.position.set(z*3.2,-1.3,0),T.add(h);let l=X8(0.22,0.32,3,8,X,0,1.2,0.6,h);l.rotation.x=0.5,b8(0.42,X,0,0,0,h,10);let c=new S0;c.position.set(0,2.5,1.4),h.add(c);for(let r=0;r<4;r++){let V0=new s(new B8(0.1,1,6),W);V0.position.set((r-1.5)*0.22,0.45,0),V0.rotation.set(-0.3,0,(r-1.5)*-0.25),c.add(V0)}T.userData.side=z,B.push({shoulder:T,elbow:h})}let S=70,_=new n6(new F8(0.2,0.06,6,12),new k0({color:"#2a2c34",metalness:0.9,roughness:0.35}),S),P=new I8;for(let z=0;z<S;z++){let T=z/S,f=3.5+T*10,h=T*u8*2.2,l=G(f)*0.98+0.2;P.position.set(Math.cos(h)*l,f,Math.sin(h)*l),P.rotation.set(z%2?Math.PI/2:0,-h,0.4),P.updateMatrix(),_.setMatrixAt(z,P.matrix)}_.castShadow=!0,Z.add(_);let v={mouth:0,attack:0,hurt:0},M=new A;return{group:Z,top:q,state:v,radiusAt:G,mouthPosition(){return R.getWorldPosition(M)},faceTo(z,T){let h=Math.atan2(z-Z.position.x,T-Z.position.z)-Z.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),Z.rotation.y+=h*0.08},hurt(){v.hurt=1},update(z,T){v.hurt=Math.max(0,v.hurt-T*4),v.attack=Math.max(0,v.attack-T*1.5),Q.emissiveIntensity=v.hurt*1.8;let f=1+Math.sin(z*1.8)*0.015;for(let h of Z.children)if(h.geometry?.type==="ConeGeometry"&&h.material===$)h.scale.set(f,1,f);R.scale.y=0.6+v.mouth*1.3+Math.sin(z*3)*0.08,v.mouth=Math.max(0,v.mouth-T*2);for(let h of O)h.scale.y=0.55*(Math.sin(z*0.7)>0.985?0.1:1);for(let h of C){let l=0.8+Math.sin(z*12+h.userData.phase)*0.25+Math.sin(z*7.3+h.userData.phase*2)*0.15;h.scale.set(1,l,1)}for(let h of B){let l=h.shoulder.userData.side;h.shoulder.rotation.z=l*(Math.sin(z*1.2+l)*0.08+v.attack*0.9),h.shoulder.rotation.x=-v.attack*0.6+Math.sin(z*0.9+l)*0.05,h.elbow.rotation.x=Math.sin(z*1.5+l)*0.1-v.attack*0.5}}}}function lH(){let J=new S0,Z=E0("#3a3640",{roughness:0.9,map:P8.brick});X8(0.55,0.7,0.9,8,Z,0,0.45,0,J),X8(0.7,0.7,0.12,8,Z,0,0.96,0,J);let Q=new s(new F8(0.42,0.06,6,16),E0("#2a2c34",{metalness:0.9,roughness:0.35}));Q.rotation.x=Math.PI/2,Q.position.y=1.15,J.add(Q);let $=new k0({color:"#3a0505",emissive:"#ff2a10",emissiveIntensity:2.2,roughness:0.15,metalness:0.2}),W=new s(new s0(0.45,24,18),$);W.position.y=1.55,W.userData.dynamic=!0,J.add(W);let Y=new s(new F8(0.75,0.025,6,40),new U8({color:new X0(2.5,0.3,0.1)}));return Y.userData.dynamic=!0,Y.position.y=1.55,J.add(Y),{group:J,update(X){$.emissiveIntensity=1.6+Math.sin(X*2.4)*0.8,W.position.y=1.55+Math.sin(X*1.5)*0.06,Y.rotation.set(Math.sin(X*0.7)*0.6+1.2,X*0.8,0)}}}function dH(){let J=new S0,Z=E0("#e8b64a",{metalness:1,roughness:0.25}),Q=new s(new F8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new s(new G5(0.8,40),new k0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=m0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return b8(0.12,Z,0,3,0,J,12),J}function cH(J){let Z=new S0,Q=new B7(0.08),$=E0("#e8b64a",{metalness:1,roughness:0.25});X8(5.3,5.5,0.5,40,E0("#8a8fa0",{map:P8.brick}),0,0.25,0,Z);let W=new S0;W.userData.dynamic=!0,Z.add(W),X8(5,5,0.22,40,E0("#7a1e24",{map:P8.plank,roughness:0.5}),0,0.6,0,W),X8(0.55,0.55,4,20,E0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=U5(512,64,(G,V,D)=>{for(let O=0;O<16;O++)G.fillStyle=O%2?"#f6efe2":"#c42036",G.fillRect(O*V/16,0,V/16,D)}),X=new s(new B8(5.8,2.4,32,1,!0),new k0({map:Y,side:v8,roughness:0.7}));X.position.y=5.75,W.add(X);let K=new s(new R8(5.8,5.8,0.6,40,1,!0),E0("#e8b64a",{metalness:0.8,roughness:0.35,side:v8}));K.position.y=4.55,W.add(K),b8(0.35,$,0,7.1,0,W,16);let H=[],U=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let G=0;G<10;G++){let V=G/10*u8,D=3.7;X8(0.05,0.05,4,8,$,Math.cos(V)*3.7,2.6,Math.sin(V)*3.7,W);let O=new S0,R=E0(U[G%U.length],{roughness:0.45}),N=new s(new b5(0.28,0.8,6,12),R);N.rotation.z=Math.PI/2,O.add(N);let F=X8(0.13,0.17,0.6,10,R,0.55,0.35,0,O);F.rotation.z=-0.5;let C=m0(0.5,0.25,0.24,R,0.85,0.62,0,O);C.rotation.z=-0.4,m0(0.4,0.08,0.3,E0("#c42036"),0,0.3,0,O);for(let[B,S]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let _=X8(0.05,0.04,0.6,6,R,B,-0.4,S,O);_.rotation.z=B>0?0.5:-0.5}let E=X8(0.03,0.08,0.5,6,E0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,O);E.rotation.z=0.9,O.position.set(Math.cos(V)*3.7,1.8,Math.sin(V)*3.7),O.rotation.y=-V-Math.PI,O.userData.phase=J()*u8,W.add(O),H.push(O)}for(let G=0;G<40;G++){let V=G/40*u8;Q.add(new A(Math.cos(V)*5.86,4.3,Math.sin(V)*5.86),G%2?"#ffd36b":"#fff1d6"),Q.add(new A(Math.cos(V)*5.86,4.8,Math.sin(V)*5.86),G%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let q=new p5("#ffcf8a",40,16,2);return q.position.y=3.5,Z.add(q),{group:Z,update(G){W.rotation.y=G*0.35;for(let V of H)V.position.y=1.8+Math.sin(G*2.2+V.userData.phase)*0.35;Q.update((V,D,O)=>D.copy(O).multiplyScalar((Math.floor(G*4)+V)%4<2?1:0.35))}}}function nH(){let J=new S0,Z=15,Q=12,$=E0("#d9dde8",{metalness:0.8,roughness:0.35});for(let V of[1.8,-1.8])for(let D of[1,-1]){let O=Math.hypot(6,15),R=m0(0.4,O,0.4,$,D*3,7.5,V,J);R.rotation.z=D*Math.atan2(6,15)}m0(8,0.4,0.4,$,0,2.5,1.8,J),m0(8,0.4,0.4,$,0,2.5,-1.8,J),m0(9,0.4,5,E0("#5d5f6e",{map:P8.brick}),0,0.2,0,J);let W=new S0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=X8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let X=new B7(0.1),K=16;for(let V of[1,-1]){let D=new s(new F8(12,0.14,8,120),$);D.position.z=V,W.add(D);let O=new s(new F8(7.4399999999999995,0.08,6,80),$);O.position.z=V,W.add(O);for(let R=0;R<K;R++){let N=R/K*u8,F=X8(0.06,0.06,12,6,$,Math.cos(N)*12/2,Math.sin(N)*12/2,V,W);F.rotation.z=N-Math.PI/2;for(let C=1;C<=6;C++){let E=C/6.5*12;X.add(new A(Math.cos(N)*E,Math.sin(N)*E,V*1.08),"#ffffff")}}for(let R=0;R<96;R++){let N=R/96*u8;X.add(new A(Math.cos(N)*12,Math.sin(N)*12,V*1.12),"#ffffff")}}let H=[],U=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let V=0;V<K;V++){let D=V/K*u8,O=new S0;O.position.set(Math.cos(D)*12,Math.sin(D)*12,0);let R=new S0;R.position.y=-1,m0(1.4,1.1,1.3,E0(U[V%U.length],{roughness:0.4,metalness:0.2}),0,0,0,R),m0(1.2,0.5,1.32,E0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let N=new s(new R8(0.1,0.85,0.4,4),E0("#eef3fb",{roughness:1}));N.rotation.y=Math.PI/4,N.position.y=0.75,R.add(N),X8(0.04,0.04,1.6,6,$,0,0.9,0,R),O.add(R),W.add(O),H.push(O)}X.build(W,4);let q=X.pos.map((V)=>Math.atan2(V.y,V.x)/u8+0.5),G=X.pos.map((V)=>Math.hypot(V.x,V.y)/12);return{group:J,update(V){W.rotation.z=V*0.06;for(let O of H)O.rotation.z=-W.rotation.z;let D=Math.floor(V/12)%2;X.update((O,R)=>{if(D===0)R.setHSL((q[O]+V*0.08)%1,0.9,0.6);else R.setHSL((G[O]*0.6-V*0.25+10)%1,0.85,0.6)})}}}function sH(J,Z,Q){let $=[M7(2.4,3.2,1,Z,0.35).translate(0,2.6,0),M7(1.85,2.8,2,Z,0.35).translate(0,4.3,0),M7(1.25,2.4,3,Z,0.45).translate(0,5.8,0),AH(new R8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=E7($),Y=new k0({vertexColors:!0,flatShading:!0,roughness:0.85}),X=[...Q],K=0;while(X.length<J+Q.length&&K++<J*20){let q=Z()*u8,G=64+Math.pow(Z(),0.7)*190,V=Math.cos(q)*G,D=Math.sin(q)*G;if(Math.hypot(V-49.5,D+49.5)<18)continue;X.push({x:V,z:D,s:0.9+Z()*1.5})}let H=new n6(W,Y,X.length),U=new I8;return X.forEach((q,G)=>{U.position.set(q.x,g5(q.x,q.z)-0.2,q.z),U.rotation.set((Z()-0.5)*0.06,Z()*u8,(Z()-0.5)*0.06),U.scale.set(q.s*(0.9+Z()*0.2),q.s*(0.85+Z()*0.35),q.s*(0.9+Z()*0.2)),U.updateMatrix(),H.setMatrixAt(G,U.matrix)}),H.castShadow=!0,H.receiveShadow=!0,H.computeBoundingSphere(),H}function iH(J){let Z=new S0,Q=new k0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*u8+J()*0.2,Y=380+J()*120,X=70+J()*110,K=new B8(60+J()*70,X,7,3),H=K.attributes.position;for(let q=0;q<H.count;q++)if(H.getY(q)<X/2-0.1)H.setXYZ(q,H.getX(q)*(0.85+FQ(H.getX(q),H.getY(q),$)*0.4),H.getY(q),H.getZ(q)*(0.85+FQ(H.getZ(q),$,H.getY(q))*0.4));K.computeVertexNormals();let U=new s(K,Q);U.position.set(Math.cos(W)*Y,X/2-12,Math.sin(W)*Y),Z.add(U)}return Z}function oH(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let H=W;H;H=H.parent)if(H.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let X=["position","normal","uv"];if(W.material.vertexColors)X.push("color");for(let H of Object.keys(Y.attributes))if(!X.includes(H))Y.deleteAttribute(H);if(!Y.attributes.uv)Y.setAttribute("uv",new Z8(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let K=W.material.uuid;if(!Z.has(K))Z.set(K,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(K).list.push(Y),Q.push(W)});let $=new S0;for(let{mat:W,list:Y}of Z.values()){let X=E7(Y,!1);if(!X)continue;let K=new s(X,W);K.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,K.receiveShadow=!0,$.add(K)}return Q.forEach((W)=>W.removeFromParent()),$}function sW(J,{lowQuality:Z}){_H();let Q=Q6(2025),$={value:0},W=[],Y=[],X=[],K=[],H=LH();J.add(H.mesh),J.add(CH($)),J.add(PH()),J.add(iH(Q));let U=new A(-0.42,0.5,-0.76).normalize(),q=new s(new s0(26,32,16),new U8({color:new X0(2.4,2.35,2.1),fog:!1}));q.position.copy(U).multiplyScalar(820),J.add(q);let G=new O6(new Z6({map:a6(),color:new X0(0.5,0.55,0.8),blending:a8,depthWrite:!1,fog:!1,transparent:!0}));G.position.copy(q.position),G.scale.setScalar(260),J.add(G);let V=new JQ("#5468b8","#1a1c34",1.1);J.add(V);let D=new QQ("#b4c6ff",1.4);D.position.copy(U).multiplyScalar(90),D.castShadow=!0,D.shadow.mapSize.setScalar(Z?1024:4096);let O=D.shadow.camera;O.left=O.bottom=-62,O.right=O.top=62,O.near=10,O.far=220,D.shadow.bias=-0.0004,D.shadow.normalBias=0.04,J.add(D);let R=new S0;J.add(R);let N=new B7(0.085),F=new B7(0.1),C=[],E=IH(F);E.group.userData.dynamic=!0,R.add(E.group);let B=mH(Q);B.group.visible=!1,J.add(B.group),W.push({x:0,z:0,r:5.2});let S=[],_=[];for(let Q0=0;Q0<12;Q0++){let H0=15+Q0*30,Y0=L6(H0,15),j=vH();j.position.copy(Y0),R.add(j),W.push({x:Y0.x,z:Y0.z,r:0.35}),S.push(new A(Y0.x,3.75,Y0.z))}for(let Q0=0;Q0<12;Q0++){let H0=S[Q0],Y0=S[(Q0+1)%12],j=16,L=null;for(let Z0=0;Z0<=16;Z0++){let J0=Z0/16,g0=H0.clone().lerp(Y0,J0);if(g0.y-=Math.sin(J0*Math.PI)*1.1,Z0>0&&Z0<16)N.add(g0.clone().setY(g0.y-0.1),C6[(Q0+Z0)%C6.length]);if(L)_.push(L,g0);L=g0}let m=new A(0,E.top-1.5,0),e=H0;for(let Z0=1;Z0<26;Z0++){let J0=Z0/26,g0=m.clone().lerp(e,J0);if(g0.y-=Math.sin(J0*Math.PI)*2.2,Math.hypot(g0.x,g0.z)>7.5&&Z0%2===0)N.add(g0,Q0%2?"#fff1d6":"#ffd36b")}}let P=new cZ(new M8().setFromPoints(_),new wJ({color:"#15161d"}));J.add(P);let v=[];for(let Q0=0;Q0<4;Q0++)for(let H0 of[22.5,45,67.5])v.push(Q0*90+H0);let M=Z?4:12;v.forEach((Q0,H0)=>{let[Y0,j]=kH[H0],L=TH(Y0,j,Q),m=L6(Q0,25);if(L.group.position.copy(m),L.group.lookAt(0,0,0),R.add(L.group),L.group.updateMatrixWorld(!0),L.bulbs.forEach((e)=>N.add(L.group.localToWorld(e.p.clone()),e.c)),L.icicles.forEach((e)=>C.push({p:L.group.localToWorld(e.p.clone()),s:e.s})),H0%(12/M)===0){let e=new p5("#ffb867",14,10,2);e.position.copy(L.group.localToWorld(L.lamp.clone())),J.add(e)}W.push({x:m.x,z:m.z,r:2.7})});let z=[];for(let Q0=0;Q0<16;Q0++){let H0=11.25+Q0*22.5,Y0=(j)=>Math.abs((H0-j+540)%360-180)<13;if(Y0(0)||Y0(90)||Y0(180)||Y0(270)||Y0(135))continue;z.push({a:H0,r:41})}for(let Q0=0;Q0<18;Q0++){let H0=10+Q0*20;if(((j,L)=>Math.abs((H0-j+540)%360-180)<L)(315,24))continue;z.push({a:H0,r:54+Q()*3})}z.forEach((Q0,H0)=>{let Y0=SH(Q,H0),j=L6(Q0.a,Q0.r);j.y=g5(j.x,j.z),Y0.group.position.copy(j),Y0.group.lookAt(0,j.y,0),Y0.group.rotateY((Q()-0.5)*0.3),R.add(Y0.group),Y0.group.updateMatrixWorld(!0),Y0.bulbs.forEach((L)=>N.add(Y0.group.localToWorld(L.p.clone()),L.c)),Y0.icicles.forEach((L)=>C.push({p:Y0.group.localToWorld(L.p.clone()),s:L.s})),W.push({x:j.x,z:j.z,r:Math.max(Y0.w,Y0.d)/2+0.6})});let T=cH(Q),f=L6(135,37);T.group.position.copy(f),R.add(T.group),W.push({x:f.x,z:f.z,r:5.6}),K.push(T.update);let h=nH(),l=L6(315,70);l.y=g5(l.x,l.z),h.group.position.copy(l),h.group.lookAt(0,l.y,0),R.add(h.group),W.push({x:l.x,z:l.z,r:5}),K.push(h.update);for(let[Q0,H0]of[[160,11],[300,32],[40,33],[205,47]]){let Y0=jH(Q),j=L6(Q0,H0);j.y=g5(j.x,j.z),Y0.position.copy(j),Y0.lookAt(0,j.y,0),R.add(Y0),W.push({x:j.x,z:j.z,r:1.1})}let c=[];for(let Q0=0;Q0<24;Q0++){let H0=Q0*15+7.5,Y0=(L,m)=>Math.abs((H0-L+540)%360-180)<m;if(Y0(0,9)||Y0(90,9)||Y0(180,9)||Y0(270,9)||Y0(135,14))continue;let j=L6(H0,32+Q()*2);c.push({x:j.x,z:j.z,s:0.55+Q()*0.3}),W.push({x:j.x,z:j.z,r:1})}J.add(sH(Z?380:900,Q,c));let r=new n6(new B8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new k0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),C.length),V0=new I8;C.forEach((Q0,H0)=>{V0.position.copy(Q0.p),V0.scale.set(1,Q0.s,1),V0.updateMatrix(),r.setMatrixAt(H0,V0.matrix)}),r.computeBoundingSphere(),J.add(r);let o=(Q0,H0,Y0,j,L,m=3.2,e=3.2)=>{let Z0=L6(j,L);Y0.position.copy(Z0),Y0.lookAt(0,0,0),R.add(Y0);let J0=O7(H0);return J0.position.set(Z0.x,e,Z0.z),J0.userData.baseY=e,J.add(J0),X.push(J0),Y.push({id:Q0,label:H0,pos:Z0,radius:m,sprite:J0}),Z0},q0=o("letter","✉️ 산타에게 편지",yH(),0,19.5,4,3.8);W.push({x:q0.x,z:q0.z,r:1.4}),q0=o("card","\uD83D\uDC8C 크리스마스 카드",xH(),90,19.5,3.8,3.4),W.push({x:q0.x,z:q0.z,r:0.7}),q0=o("wish","\uD83C\uDFEE 소원 등 날리기",fH(),180,19.5,4.2,4.2),W.push({x:q0.x,z:q0.z,r:1.7});let L0=hH();q0=o("sleigh","\uD83D\uDEF7 산타 썰매 부르기",L0.group,270,19.5,4,4.6),W.push({x:q0.x,z:q0.z,r:1.3}),q0=o("fireworks","\uD83C\uDF86 불꽃놀이",bH(),45,10,3.4,2.9),W.push({x:q0.x,z:q0.z,r:0.9}),q0=o("mirror","\uD83E\uDDDD 요정 꾸미기",dH(),225,10,3.2,3.7),W.push({x:q0.x,z:q0.z,r:0.6}),q0=o("gifts","\uD83C\uDF81 미니게임: 선물 받기",pH(),315,10,3.4,3.4),W.push({x:q0.x,z:q0.z,r:1.1}),q0=o("snowball","☃️ 미니게임: 눈덩이 과녁",gH(),135,10,3.4,3.4),W.push({x:q0.x,z:q0.z,r:1.2}),q0=o("duel","⚔️ 미니게임: 눈싸움 결투",uH(),270,8.6,3.2,3.4),W.push({x:q0.x,z:q0.z,r:0.9});let n0=lH();q0=o("boss","\uD83D\uDD2E 마왕의 구슬",n0.group,90,8.6,3,3.2),W.push({x:q0.x,z:q0.z,r:0.8}),K.push(n0.update);{let Q0=O7("\uD83C\uDF84 트리 불빛 바꾸기");Q0.position.set(0,4.2,7.3),Q0.userData.baseY=4.2,J.add(Q0),X.push(Q0),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new A(0,0,0),radius:9,sprite:Q0,ring:5.2})}N.build(J,5),F.build(E.group,5),R.add(oH(R));let o0=0,K0=0,M0=0,c0=new X0(1,0.08,0.03),h0={fog:J.fog?J.fog.color.clone():null,hemiSky:V.color.clone(),hemiGround:V.groundColor.clone(),moon:D.color.clone()},A0=new X0().setRGB(0.16,0.015,0.01,CJ),i0=new X0("#8a2a30"),W8=new X0("#2a0806"),a0=new X0("#ff8a6a"),D0=new X0("#ffb867"),P0=new X0("#ff2a0a");function y(Q0,H0=0,Y0=0){if(M0=Q0,H.uniforms.uDemon.value=Q0,h0.fog&&J.fog)J.fog.color.copy(h0.fog).lerp(A0,Q0);V.color.copy(h0.hemiSky).lerp(i0,Q0),V.groundColor.copy(h0.hemiGround).lerp(W8,Q0),D.color.copy(h0.moon).lerp(a0,Q0),E.light.color.copy(D0).lerp(P0,Q0),E.light.intensity=90+300*Q0;let j=Math.min(1,Q0*1.7);E.group.visible=j<0.999,E.group.scale.set(1-j*0.6,Math.max(0.001,1-j),1-j*0.6);let L=Math.sin(Y0*47)*H0*0.25,m=Math.cos(Y0*39)*H0*0.25;E.group.position.set(L,0,m);let e=Math.max(0,(Q0-0.25)/0.75);B.group.visible=e>0.001,B.group.scale.setScalar(0.35+0.65*e),B.group.position.set(L,-7*(1-e),m)}let x0=F.pos.map((Q0)=>Q0.y/E.top),z0=F.pos.map((Q0)=>Math.atan2(Q0.z,Q0.x)/u8+0.5),u0=[(Q0,H0,Y0,j,L)=>H0.copy(Y0).multiplyScalar(0.55+0.45*Math.sin(L*2.2+j)),(Q0,H0,Y0,j,L)=>H0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(x0[Q0]*18-L*4))**2),(Q0,H0,Y0,j,L)=>H0.setHSL((x0[Q0]*0.8+L*0.15)%1,0.95,0.55),(Q0,H0,Y0,j,L)=>H0.set((Q0+Math.floor(L*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(Q0,H0,Y0,j,L)=>H0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(L*5+j*3)>0.92?2:0.25+0.2*Math.sin(z0[Q0]*u8*3+L))];function R0(Q0,H0,Y0){H.uniforms.uTime.value=Q0,$.value=Q0,E.star.rotation.y=Q0*0.6;let j=u0[o0];if(F.update((L,m,e,Z0)=>j(L,m,e,Z0,Q0)),N.update((L,m,e,Z0)=>m.copy(e).lerp(c0,M0).multiplyScalar(0.62+0.38*Math.sin(Q0*(1.6+M0*6)+Z0))),M0>0)B.update(Q0,H0);for(let L of K)L(Q0);for(let L of X)L.position.y=L.userData.baseY+Math.sin(Q0*2+L.position.x)*0.08;if(K0>0)K0=Math.max(0,K0-H0*0.5),L0.bell.rotation.z=Math.sin(Q0*9)*0.35*K0;if(Y0){let L=D.target.position;L.set(Y0.position.x*0.5,0,Y0.position.z*0.5),L.x=Math.max(-40,Math.min(40,L.x)),L.z=Math.max(-40,Math.min(40,L.z)),D.position.copy(L).addScaledVector(U,90),D.target.updateMatrixWorld()}}return{update:R0,colliders:W,hotspots:Y,moonDir:U,treeTop:E.top,cycleTree(){return o0=(o0+1)%u0.length,o0},ringBell(){K0=1},setDemon:y,demon:B,landmarks:{carousel:f.clone(),ferris:l.clone()},panic:!1,setShadowQuality(Q0){D.shadow.mapSize.setScalar(Q0?1024:4096),D.shadow.map?.dispose(),D.shadow.map=null}}}function iW(J){let $=new M8,W=new Float32Array(J*4);for(let H=0;H<J*4;H++)W[H]=Math.random();$.setAttribute("position",new S8(new Float32Array(J*3),3)),$.setAttribute("seed",new S8(W,4));let Y={uTime:{value:0},uCenter:{value:new A},uMap:{value:a6()},uScale:{value:1},uWind:{value:1}},X=new h8({uniforms:Y,transparent:!0,depthWrite:!1,blending:a8,vertexShader:`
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
      }`}),K=new H7($,X);return K.frustumCulled=!1,{points:K,update(H,U,q){Y.uTime.value=H,Y.uCenter.value.copy(U),Y.uScale.value=q}}}var A6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],W6=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],$6=(J,Z={})=>new k0({color:J,roughness:0.6,...Z});function uJ(J=A6[0],Z=W6[0]){let Q=new S0,$=new S0;Q.add($);let W={body:$6(J.body,{roughness:0.75}),hat:$6(J.hat,{roughness:0.8}),legs:$6(J.legs,{roughness:0.7}),skin:$6(Z,{roughness:0.55}),white:$6("#f7f7f2",{roughness:0.95}),dark:$6("#1a1414",{roughness:0.4}),gold:$6("#e8b64a",{metalness:1,roughness:0.3}),cheek:$6("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:$6("#5b2f1a",{roughness:0.5})},Y=(F,C,E,B,S,_=$)=>{let P=new s(F,C);return P.position.set(E,B,S),P.castShadow=!0,_.add(P),P},X=[];for(let F of[1,-1]){let C=new S0;C.position.set(F*0.13,0.62,0),$.add(C),Y(new b5(0.1,0.32,4,10),W.legs,0,-0.26,0,C);let E=Y(new b5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,C);E.rotation.x=Math.PI/2;let B=Y(new B8(0.06,0.18,8),W.shoe,0,-0.44,0.25,C);B.rotation.x=-0.6,X.push(C)}let K=Y(new M6([new $0(0,0),new $0(0.4,0),new $0(0.36,0.2),new $0(0.3,0.45),new $0(0.26,0.62),new $0(0.12,0.7),new $0(0,0.7)],20),W.body,0,0.6,0);for(let F=0;F<10;F++){let C=F/10*Math.PI*2,E=Y(new B8(0.09,0.16,4),W.body,Math.sin(C)*0.36,0.56,Math.cos(C)*0.36);E.rotation.x=Math.PI}Y(new R8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new C8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let F=0;F<3;F++)Y(new s0(0.03,8,6),W.gold,0,0.98+F*0.1,0.27-F*0.03);let H=Y(new F8(0.15,0.06,8,16),W.white,0,1.28,0);H.rotation.x=Math.PI/2;let U=[];for(let F of[1,-1]){let C=new S0;C.position.set(F*0.3,1.18,0),$.add(C);let E=Y(new b5(0.075,0.3,4,10),W.body,F*0.04,-0.2,0,C);E.rotation.z=F*0.15,Y(new s0(0.08,12,10),W.skin,F*0.07,-0.44,0,C),Y(new F8(0.07,0.03,6,12),W.white,F*0.065,-0.37,0,C).rotation.x=Math.PI/2,U.push(C)}let q=new S0;q.position.y=1.62,$.add(q),Y(new s0(0.32,24,18),W.skin,0,0,0,q);for(let F of[1,-1]){Y(new s0(0.045,10,8),W.dark,F*0.11,0.03,0.28,q),Y(new s0(0.015,6,4),W.white,F*0.1+0.012,0.05,0.32,q);let C=Y(new s0(0.06,10,8),W.cheek,F*0.19,-0.07,0.24,q);C.scale.set(1,0.6,0.4),C.castShadow=!1;let E=Y(new B8(0.08,0.32,10),W.skin,F*0.34,0.06,-0.02,q);E.rotation.z=F*-1.25,E.rotation.x=-0.25}Y(new s0(0.05,10,8),W.skin,0,-0.03,0.31,q);let G=Y(new F8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,q);G.rotation.z=Math.PI;let V=new S0;V.position.y=0.18,q.add(V);let D=Y(new F8(0.3,0.07,10,24),W.white,0,0,0,V);D.rotation.x=Math.PI/2;let O=new S0;V.add(O),Y(new B8(0.3,0.75,20,3),W.hat,0,0.37,0,O);let R=Y(new s0(0.09,12,10),W.white,0,0.76,0,O);O.rotation.x=-0.35;let N=Y(new s0(0.05,10,8),W.gold,0,0.82,0,O);return N.visible=!1,Q.userData={body:$,legs:X,arms:U,head:q,hat:V,hatTip:O,pom:R,mats:W,phase:Math.random()*10},Q}function oW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function I6(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let X=Y.phase,K=Math.sin(X)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=K,Y.legs[1].rotation.x=-K,Y.arms[0].rotation.x=-K*0.8,Y.arms[1].rotation.x=K*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(X*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(X))*0.07*Q+Math.sin(X*0.5)*0.01,Y.body.rotation.z=Math.sin(X)*0.04*Q,Y.head.rotation.y=Math.sin(X*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(X)*0.18*Q+Math.sin(X*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,X,Q)}var NQ=(J,Z)=>new k0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function t0(J,Z,Q,$=0,W=0,Y=0){let X=new s(J,Z);return X.position.set($,W,Y),X.castShadow=!0,Q.add(X),X}function EQ(J,Z,Q){let $=new s0(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=v8,new s($,W)}var L7={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new k0({color:"#7a4a2a",roughness:0.95}),$=new k0({color:"#f3e2c4",roughness:0.95}),W=new k0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=EQ(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let U of[1,-1]){let q=new S0;q.position.set(U*0.17,0.3,-0.04),q.rotation.z=U*-0.45,Z.head.add(q),t0(new R8(0.03,0.045,0.5,8),W,q,0,0.25,0);for(let[V,D,O]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=t0(new R8(0.02,0.028,D,6),W,q,U*Math.sin(O)*D*0.5,V+Math.cos(Math.abs(O))*D*0.5,0);R.rotation.z=-U*O}let G=t0(new s0(0.08,10,8),Q,Z.head,U*0.3,0.2,-0.05);G.scale.set(0.5,1.2,0.35),G.rotation.z=U*-0.8}t0(new s0(0.075,14,12),NQ("#ff2a2a",7),Z.head,0,-0.03,0.33),t0(new s0(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),t0(new s0(0.09,10,8),$,Z.body,0,0.72,-0.36);let K=t0(new F8(0.17,0.035,8,20),new k0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);K.rotation.x=Math.PI/2;let H=t0(new s0(0.065,14,10),new k0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(U,q,G)=>{H.position.x=Math.sin(q*2)*0.02*(0.3+G)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new k0({color:"#eef3ff",roughness:0.55}),$=NQ("#9fdcff",2.2),W=new k0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=EQ(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),t0(new b5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let K=new S0;K.position.set(0,0.24,-0.02),K.rotation.x=-0.15,Z.head.add(K);let H=t0(new F8(0.2,0.022,8,28),W,K);H.rotation.x=Math.PI/2;for(let C=0;C<7;C++){let E=C/7*Math.PI*2,B=C===0?0.32:0.14+C%2*0.08;t0(new B8(0.035,B,6),$,K,Math.sin(E)*0.2,B/2,Math.cos(E)*0.2).rotation.set(Math.cos(E)*0.25,0,-Math.sin(E)*0.25)}let U=new M6([new $0(0.27,0),new $0(0.33,-0.15),new $0(0.45,-0.45),new $0(0.58,-0.75),new $0(0.62,-0.8),new $0(0,-0.8)],28),q=new k0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});t0(U,q,Z.body,0,0.85,0);let G=new k0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:v8,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),V=new s(new R8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),G);V.position.set(0,0.68,-0.04),Z.body.add(V);let D=new S0;D.position.set(0.07,-0.44,0.02),D.rotation.x=-1.1,Z.arms[0].add(D),t0(new R8(0.015,0.02,0.6,8),W,D,0,0.25,0);let O=t0(new s6(0.08),NQ("#e8f6ff",6),D,0,0.58,0),R=new S0;R.position.y=1.2,J.add(R);let N=[];for(let C=0;C<6;C++){let E=t0(new s6(0.045),$,R);E.userData.a=C/6*Math.PI*2,N.push(E)}let F=0;Z.extra=(C)=>{F+=C,O.rotation.y+=C*3,O.scale.setScalar(1+Math.sin(F*6)*0.2);for(let E of N){let B=E.userData.a+F*1.2;E.position.set(Math.cos(B)*0.75,Math.sin(F*2+E.userData.a*2)*0.35,Math.sin(B)*0.75),E.rotation.y+=C*4}}}}};L7.poop={outfit:{body:"#7a4a24",hat:"#7a4a24",legs:"#5a3418"},dress(J){let Z=J.userData,Q=new k0({color:"#7a4a24",roughness:0.3,metalness:0.05}),$=new k0({color:"#111111",roughness:0.5});Z.hat.visible=!1;let W=new S0;W.position.y=0.2,Z.head.add(W),[[0.3,0.13,0],[0.22,0.11,0.17],[0.13,0.09,0.31]].forEach(([O,R,N])=>{let F=t0(new F8(O,R,12,28),Q,W,0,N,0);F.rotation.x=Math.PI/2});let Y=t0(new B8(0.09,0.22,12),Q,W,0.03,0.47,0);Y.rotation.z=-0.5;let X=t0(new F8(0.34,0.13,12,28),Q,Z.body,0,0.72,0);X.rotation.x=Math.PI/2;let K=new S0;K.position.set(0.07,-0.5,0.06),Z.arms[0].add(K),t0(new R8(0.09,0.09,0.16,16),new k0({color:"#fafafa",roughness:0.9}),K);let H=t0(new E5(0.14,0.35),new k0({color:"#fafafa",roughness:0.9,side:v8}),K,0.09,-0.17,0);H.rotation.y=Math.PI/2;let U=new k0({color:"#9be36a",emissive:"#7bd04a",emissiveIntensity:0.9,transparent:!0,opacity:0.6}),q=[];for(let O=0;O<3;O++){let R=[];for(let F=0;F<=12;F++)R.push(new A(Math.sin(F*0.9)*0.08,F*0.05,0));let N=new s(new C9(new R6(R),24,0.018,6),U);N.position.set((O-1)*0.22,2.55,-0.05),N.userData.phase=O*2.1,J.add(N),q.push(N)}let G=[],V=new U8({color:"#dfe8ff",transparent:!0,opacity:0.7,side:v8});for(let O=0;O<4;O++){let R=new S0;t0(new s0(0.035,8,6),$,R);for(let N of[1,-1]){let F=new s(new E5(0.06,0.035),V);F.position.set(N*0.04,0.02,0),F.userData.side=N,R.add(F)}R.userData={a:O/4*Math.PI*2,r:0.45+O*0.08,h:1.9+O*0.15,sp:2+O*0.7},J.add(R),G.push(R)}let D=0;Z.extra=(O)=>{D+=O;for(let R of q){let N=(D*0.5+R.userData.phase)%1;R.position.y=2.45+N*0.5,R.material.opacity=0.6*Math.sin(N*Math.PI),R.rotation.y=Math.sin(D+R.userData.phase)*0.6}for(let R of G){let N=R.userData,F=N.a+D*N.sp;R.position.set(Math.cos(F)*N.r+Math.sin(D*7+N.a)*0.05,N.h+Math.sin(D*5+N.a)*0.12,Math.sin(F)*N.r),R.rotation.y=-F;for(let C of R.children)if(C.userData.side)C.rotation.y=C.userData.side*Math.sin(D*60)*0.8}}}};L7.santa={outfit:{body:"#c8102e",hat:"#c8102e",legs:"#c8102e"},dress(J){let Z=J.userData,Q=new k0({color:"#c8102e",roughness:0.7}),$=new k0({color:"#f7f7f2",roughness:1}),W=new k0({color:"#141414",roughness:0.35}),Y=new k0({color:"#f2c14e",metalness:1,roughness:0.25});t0(new s0(0.27,18,14),$,Z.head,0,-0.2,0.15).scale.set(1.1,1.05,0.7);for(let D of[1,-1]){let O=t0(new b5(0.045,0.12,4,8),$,Z.head,D*0.08,-0.08,0.3);O.rotation.z=D*1.2}for(let D of[1,-1])t0(new F8(0.065,0.012,6,18),Y,Z.head,D*0.11,0.03,0.31);t0(new R8(0.008,0.008,0.08,6),Y,Z.head,0,0.04,0.32).rotation.z=Math.PI/2,t0(new s0(0.36,20,16),Q,Z.body,0,0.98,0.08);let K=t0(new F8(0.36,0.06,8,28),W,Z.body,0,0.86,0.05);K.rotation.x=Math.PI/2;let H=t0(new C8(0.2,0.15,0.04),Y,Z.body,0,0.86,0.42);t0(new C8(0.12,0.08,0.05),W,H,0,0,0.005);let U=t0(new F8(0.4,0.07,8,28),$,Z.body,0,0.6,0);U.rotation.x=Math.PI/2;for(let D=0;D<2;D++)t0(new s0(0.04,8,6),$,Z.body,0,1.12+D*0.13,0.4-D*0.05);let q=t0(new s0(0.38,16,12),new k0({color:"#8b5a2b",roughness:1}),Z.body,0,1.05,-0.48);q.scale.set(1,1.15,0.8),["#2d7d46","#2559c9","#f2c14e"].forEach((D,O)=>{t0(new C8(0.16,0.16,0.16),new k0({color:D,roughness:0.5}),Z.body,(O-1)*0.14,1.5,-0.5).rotation.set(0.3*O,O,0.2)});let V=0;Z.extra=(D,O,R)=>{V+=D,q.rotation.z=Math.sin(O)*0.08*R}}};L7.ginger={outfit:{body:"#b5713a",hat:"#b5713a",legs:"#b5713a"},dress(J){let Z=J.userData;Z.hat.visible=!1,Z.mats.skin.color.set("#c47f45"),Z.mats.cheek.color.set("#ff5a6e");let Q=new k0({color:"#ffffff",roughness:0.4}),$=(H,U,q,G,V,D)=>{let O=[];for(let R=0;R<=q;R++)O.push(new A(-H/2+R/q*H,R%2?U:-U,0));return t0(new C9(new R6(O),q*8,0.018,6),Q,D,0,G,V)};$(0.32,0.025,8,0.2,0.25,Z.head).rotation.x=-0.6;let W=t0(new F8(0.06,0.02,6,16,Math.PI*1.6),Q,Z.head,0,0.33,0);W.rotation.x=Math.PI/2,$(0.5,0.03,10,0.68,0.33,Z.body),$(0.34,0.025,8,1.2,0.2,Z.body),["#e8203a","#2fbf5a","#e8203a"].forEach((H,U)=>{let q=t0(new s0(0.055,12,8,0,Math.PI*2,0,Math.PI/2),new k0({color:H,roughness:0.15,metalness:0.1}),Z.body,0,0.95+U*0.12,0.31-U*0.03);q.rotation.x=Math.PI/2});for(let H of[1,-1]){let U=t0(new B8(0.06,0.12,4),new k0({color:"#e8203a",roughness:0.5}),Z.body,H*0.06,1.28,0.16);U.rotation.z=H*Math.PI/2}for(let H of Z.arms)$(0.16,0.015,6,-0.32,0.08,H);for(let H of Z.legs)$(0.18,0.015,6,-0.38,0.11,H);let Y=aH(),X=new R6([new A(0,-0.25,0),new A(0,0.25,0),new A(0,0.42,0),new A(0.06,0.52,0),new A(0.15,0.52,0),new A(0.2,0.42,0)]),K=new S0;K.position.set(0.07,-0.44,0.04),K.rotation.x=-0.4,Z.arms[0].add(K),t0(new C9(X,40,0.035,10),new k0({map:Y,roughness:0.25}),K)}};L7.berry={outfit:{body:"#e8323f",hat:"#e8323f",legs:"#fff4f4"},dress(J){let Z=J.userData,Q=new k0({color:"#e8323f",roughness:0.45}),$=new k0({color:"#ffe066",roughness:0.4}),W=new k0({color:"#3cb55a",roughness:0.6,side:v8}),Y=new s0(0.018,6,4);Z.hat.visible=!1;let X=EQ(0.37,1,Q);X.position.set(0,0.03,-0.02),X.castShadow=!0,Z.head.add(X);for(let N=0;N<26;N++){let F=0.25+N%5*0.2,C=N*2.4,E=Math.sin(F)*Math.sin(C),B=Math.sin(F)*Math.cos(C),S=Math.cos(F);if(B>0.35&&S<0.75)continue;let _=t0(Y,$,Z.head,E*0.375,S*0.375+0.03,B*0.375-0.02);_.scale.set(1,1.6,1),_.lookAt(E*2,S*2,B*2)}let K=new S0;K.position.set(0,0.38,-0.03),Z.head.add(K);for(let N=0;N<6;N++){let F=N/6*Math.PI*2,C=t0(new s0(0.11,10,6),W,K,Math.sin(F)*0.1,0,Math.cos(F)*0.1);C.scale.set(0.45,0.12,1),C.rotation.y=F,C.rotation.x=0.35}let H=t0(new R8(0.018,0.025,0.14,6),W,K,0,0.07,0);H.rotation.z=0.3;for(let N=0;N<22;N++){let F=0.08+N%6*0.085,C=0.4-F*0.27+0.01,E=N*2.2;t0(Y,$,Z.body,Math.sin(E)*C,0.6+F,Math.cos(E)*C).scale.set(1,1.6,1)}for(let N=0;N<8;N++){let F=N/8*Math.PI*2,C=t0(new s0(0.09,10,6),W,Z.body,Math.sin(F)*0.17,1.27,Math.cos(F)*0.17);C.scale.set(0.5,0.15,1),C.rotation.y=F,C.rotation.x=-0.5}let U=new S0;U.position.set(0.08,-0.56,0.05),Z.arms[0].add(U);let q=new k0({color:"#c9915a",roughness:0.9,side:v8});t0(new R8(0.13,0.1,0.12,16,1,!0),q,U),t0(new G5(0.1,16),q,U,0,-0.06,0).rotation.x=-Math.PI/2;let G=t0(new F8(0.11,0.012,6,16,Math.PI),q,U,0,0.06,0);G.rotation.y=Math.PI/2;for(let N=0;N<4;N++){let F=t0(new B8(0.045,0.08,10),Q,U,Math.cos(N*1.6)*0.06,0.06,Math.sin(N*1.6)*0.06);F.rotation.x=Math.PI}let V=new z6;V.moveTo(0,-0.05),V.bezierCurveTo(-0.1,0.02,-0.06,0.09,0,0.04),V.bezierCurveTo(0.06,0.09,0.1,0.02,0,-0.05);let D=new yJ(V),O=[];for(let N=0;N<3;N++){let F=new s(D,new U8({color:new X0(2.2,0.7,1.1),transparent:!0,side:v8,depthWrite:!1}));F.userData.phase=N/3,J.add(F),O.push(F)}let R=0;Z.extra=(N)=>{R+=N,K.rotation.y=Math.sin(R*1.5)*0.15;for(let F of O){let C=(R*0.35+F.userData.phase)%1;F.position.set(Math.sin(C*8+F.userData.phase*6)*0.25,2.3+C*0.9,0.1),F.scale.setScalar(0.6+C*0.8),F.material.opacity=Math.sin(C*Math.PI),F.rotation.z=Math.sin(R*3+F.userData.phase*5)*0.3}}}};var P6;function aH(){if(P6)return P6;let J=document.createElement("canvas");J.width=128,J.height=32;let Z=J.getContext("2d");Z.fillStyle="#ffffff",Z.fillRect(0,0,128,32),Z.fillStyle="#e8203a";for(let Q=-32;Q<160;Q+=32)Z.beginPath(),Z.moveTo(Q,32),Z.lineTo(Q+14,32),Z.lineTo(Q+30,0),Z.lineTo(Q+16,0),Z.fill();return P6=new U7(J),P6.colorSpace=LJ,P6.wrapS=P6.wrapT=_J,P6.repeat.set(6,1),P6}function aW(J,Z){let Q=L7[J],$=uJ(Q.outfit,Z);return Q.dress($),$}var k6=Math.PI*2;class rW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new M8;Z.setAttribute("position",new S8(this.pos,3).setUsage(jZ)),Z.setAttribute("color",new S8(this.col,3).setUsage(jZ)),this.points=new H7(Z,new TJ({size:0.42,map:a6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:a8,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let X=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],X*3),this.vel.set([Z.x,Z.y,Z.z],X*3),this.base.set([Q.r,Q.g,Q.b],X*3),this.life[X]=$,this.maxLife[X]=$,this.drag[X]=W,this.grav[X]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),X=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,K=Y*Y*X;this.col[$]=this.base[$]*K,this.col[$+1]=this.base[$+1]*K,this.col[$+2]=this.base[$+2]*K}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var mJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function tW(J,Z){let Q=new rW(16000);J.add(Q.points);let $=[],W=new p5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new A,X=new X0;function K(_,P=0){$.push({p:_.clone(),v:new A((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:P,col:mJ[Math.floor(Math.random()*mJ.length)],col2:mJ[Math.floor(Math.random()*mJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function H(_){let[v,M,z]=_.col;W.color.setRGB(v,M,z).multiplyScalar(0.3),W.position.copy(_.p),W.userData.t=0;for(let T=0;T<260;T++){let f;if(_.type===1){let c=T/260*k6;f=Y.set(Math.cos(c),Math.sin(c)*0.3+(Math.random()-0.5)*0.08,Math.sin(c)).normalize()}else if(_.type===2){let c=T/260*k6,r=16*Math.sin(c)**3,V0=13*Math.cos(c)-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c);f=Y.set(r/17,V0/17,(Math.random()-0.5)*0.1)}else{let c=Math.random()*2-1,r=Math.random()*k6,V0=Math.sqrt(1-c*c);f=Y.set(V0*Math.cos(r),c,V0*Math.sin(r))}let h=_.type===2?11:12+Math.random()*3,l=T%3===0?_.col2:_.col;Q.emit(_.p,f.clone().multiplyScalar(h),X.setRGB(l[0],l[1],l[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(_.type===3)for(let T=0;T<140;T++){let f=Math.random()*2-1,h=Math.random()*k6,l=Math.sqrt(1-f*f);Q.emit(_.p,Y.set(l*Math.cos(h),f,l*Math.sin(h)).multiplyScalar(6),X.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(_.p)}let U=new R8(0.42,0.3,0.85,14,1,!0),q=new k0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:v8,roughness:0.6}),G=new U8({color:new X0(6,4,1.5)}),V=[];function D(_,P){let v=new S0;v.add(new s(U,q));let M=new s(new s0(0.1,8,6),G);if(M.position.y=-0.38,v.add(M),v.position.copy(_),J.add(v),V.push({g:v,rising:P,seed:Math.random()*100,drift:new A((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),V.length>80){let z=V.shift();J.remove(z.g)}}let O=new S0;{let _=new k0({color:"#c41e2e",roughness:0.35,metalness:0.25}),P=new k0({color:"#e8b64a",metalness:1,roughness:0.25}),v=new s(new C8(2.4,1,1.5),_);v.position.y=0.9,O.add(v);let M=new s(new C8(0.4,1,1.5),_);M.position.set(-1.1,1.6,0),O.add(M);let z=new s(new R8(0.5,0.5,1.5,16,1,!1,0,Math.PI),_);z.rotation.x=Math.PI/2,z.position.set(1.2,0.9,0),O.add(z);for(let q0 of[0.6,-0.6]){let L0=new s(new F8(1.5,0.06,6,30,Math.PI*0.7),P);L0.rotation.z=Math.PI*1.15,L0.position.set(0.2,1.2,q0),O.add(L0)}let T=new S0,f=new s(new s0(0.6,16,12),_);f.scale.set(1,1.15,1),T.add(f);let h=new s(new s0(0.32,16,12),new k0({color:"#f1c19a"}));h.position.y=0.85,T.add(h);let l=new s(new s0(0.32,16,12),new k0({color:"#f7f7f2",roughness:1}));l.scale.set(1,1.2,0.8),l.position.set(0.12,0.62,0),T.add(l);let c=new s(new B8(0.3,0.6,16),_);c.position.y=1.25,c.rotation.z=0.4,T.add(c);let r=new s(new s0(0.1,8,6),l.material);r.position.set(-0.22,1.5,0),T.add(r),T.position.set(-0.4,1.9,0),O.add(T);let V0=new s(new s0(0.6,14,10),new k0({color:"#7a5a3a",roughness:1}));V0.position.set(-0.9,1.9,0.2),O.add(V0),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([q0,L0],n0)=>{let o0=_7(n0===0);o0.scale.setScalar(0.9),o0.position.set(q0,0.2,L0),o0.userData.phase=n0,O.add(o0)}),O.visible=!1,O.scale.setScalar(1.3),J.add(O)}let R=-1,N=26,F=[],C=[],E=new C8(0.6,0.4,0.04),B=new k0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function S(_,P){let v=new s(E,B),M=new s(new G5(0.07,12),new U8({color:new X0(2.5,0.2,0.2)}));M.position.z=0.025,v.add(M),v.position.copy(_),J.add(v),C.push({m:v,from:_.clone(),to:P.clone(),t:0})}return{fireworksShow(_){for(let v=0;v<9;v++){let M=_.clone().add(new A((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));K(M,v*0.55+Math.random()*0.3)}},launchLantern(_){D(_.clone().add(new A(0,2.2,0)),!0)},restoreLanterns(_){for(let P=0;P<_;P++){let v=Math.random()*k6,M=10+Math.random()*45;D(new A(Math.cos(v)*M,36+Math.random()*34,Math.sin(v)*M),!1)}},callSleigh(){if(R>=0)return!1;return R=0,O.visible=!0,Z?.sleighBells(N),!0},sendLetter:S,portal(_){let P=new s(new B6(0.9,1.15,48).rotateX(-Math.PI/2),new U8({color:new X0(1.6,0.9,3.2),transparent:!0,depthWrite:!1,side:v8,blending:a8}));P.position.copy(_).setY(_.y+0.06),J.add(P),F.push({ring:P,t:0,pos:_.clone()});for(let v=0;v<120;v++){let M=v/120*k6*3,z=1.1,T=_.clone().add(new A(Math.cos(M)*1.1,0.1+v/120*0.4,Math.sin(M)*1.1)),f=new A(-Math.sin(M)*2.5,3+Math.random()*3,Math.cos(M)*2.5),h=v%3?X.setRGB(1.2,0.7,2.8):X.setRGB(0.6,2,2.8);Q.emit(T,f,h,1+Math.random()*0.6,{drag:1.5,grav:-0.5})}},burst(_,P,v,M,z=2,T=0,f=1){for(let h=0;h<f;h++){let l=f>1?Y.copy(P).add(new A((Math.random()-0.5)*6,(Math.random()-0.5)*6,(Math.random()-0.5)*6)):P;Q.emit(_,l,v,M,{drag:z,grav:T})}},sparkle(_,P,v=40){for(let M=0;M<v;M++){let z=Math.random()*2-1,T=Math.random()*k6,f=Math.sqrt(1-z*z),h=2.5+Math.random()*3.5;Q.emit(_,Y.set(f*Math.cos(T)*h,Math.abs(z)*h+1.5,f*Math.sin(T)*h),P,0.7+Math.random()*0.5,{drag:2.2,grav:5})}},update(_,P){for(let v=$.length-1;v>=0;v--){let M=$[v];if(M.delay>0){M.delay-=_;continue}if(!M.launched)M.launched=!0,Z?.whoosh();if(M.v.y-=9*_,M.p.addScaledVector(M.v,_),M.fuse-=_,Q.emit(M.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),X.setRGB(2.5,1.6,0.7),0.6,{drag:2}),M.fuse<=0)H(M),$.splice(v,1)}W.userData.t+=_,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let v of V){let M=v.g.position.y;if(v.rising&&M<v.target)v.g.position.y+=_*(1+Math.min(1.5,(M-2)*0.05));else v.rising=!1,v.g.position.y+=Math.sin(P*0.3+v.seed)*0.004;v.g.position.x+=(v.drift.x+Math.sin(P*0.4+v.seed)*0.25)*_,v.g.position.z+=(v.drift.z+Math.cos(P*0.35+v.seed)*0.25)*_,v.g.rotation.y+=_*0.2,v.g.children[1].scale.setScalar(0.85+Math.sin(P*12+v.seed)*0.15)}if(R>=0){R+=_;let v=R/N,M=v*k6*1.25-Math.PI/2,z=46-v*10,T=16+Math.sin(v*Math.PI)*14+v*30,f=new A(Math.cos(M)*z,T,Math.sin(M)*z),h=new A(Math.cos(M+0.05)*z,T+0.2,Math.sin(M+0.05)*z);O.position.copy(f),O.lookAt(h),O.rotateY(-Math.PI/2),O.rotation.z+=Math.sin(P*2)*0.03;for(let c of O.children)if(c.userData.phase!==void 0)c.position.y=0.2+Math.sin(P*6+c.userData.phase)*0.25;let l=f.clone().addScaledVector(h.sub(f).normalize(),-2);for(let c=0;c<10;c++)Q.emit(l,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),X.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(v>=1)R=-1,O.visible=!1}for(let v=C.length-1;v>=0;v--){let M=C[v];M.t+=_/4;let z=Math.min(1,M.t),T=z*z*(3-2*z);if(M.m.position.lerpVectors(M.from,M.to,T),M.m.position.y+=Math.sin(z*Math.PI)*8,M.m.rotation.set(Math.sin(P*3)*0.3,P*2,Math.cos(P*2)*0.2),Math.random()<0.6)Q.emit(M.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),X.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(z>=1)J.remove(M.m),C.splice(v,1)}for(let v=F.length-1;v>=0;v--){let M=F[v];if(M.t+=_,M.ring.scale.setScalar(1+Math.sin(Math.min(1,M.t/0.9)*Math.PI)*0.6),M.ring.rotation.y+=_*4,M.ring.material.opacity=Math.max(0,1-M.t/1.1),M.t>1.1)J.remove(M.ring),F.splice(v,1)}Q.update(_,P)}}}var rH={C:0,D:2,E:4,F:5,G:7,A:9,B:11},tH=(J)=>12*(Number(J.at(-1))+1)+rH[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),OQ=(J)=>440*Math.pow(2,(J-69)/12),eH={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function eW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:tH(Q),Number($)]})}var J4=[{bpm:132,bar:4,oct:12,melody:eW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:eW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function Z4(){let J=null,Z,Q,$,W,Y,X=!0,K=!1,H=null,U={song:0,bar:0,time:0,events:null};function q(){if(J)return;let E=window.AudioContext||window.webkitAudioContext;if(!E)return;J=new E,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let B=J.createGain();B.gain.value=0.85,Z.connect(B).connect(J.destination),W=J.createConvolver();let S=J.sampleRate*3,_=J.createBuffer(2,S,J.sampleRate);for(let M=0;M<2;M++){let z=_.getChannelData(M);for(let T=0;T<S;T++)z[T]=(Math.random()*2-1)*Math.pow(1-T/S,3.2)}W.buffer=_;let P=J.createGain();P.gain.value=0.32,W.connect(P).connect(Z),Q=J.createGain(),Q.gain.value=X?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let v=Y.getChannelData(0);for(let M=0;M<v.length;M++)v[M]=Math.random()*2-1}function G(E,B,S=0.25,_=1.8,P=Q){let v=OQ(B),M=J.createOscillator();M.frequency.value=v;let z=J.createOscillator();z.frequency.value=v*3.5;let T=J.createGain();T.gain.setValueAtTime(v*2.2,E),T.gain.exponentialRampToValueAtTime(v*0.05,E+_*0.7),z.connect(T).connect(M.frequency);let f=J.createGain();f.gain.setValueAtTime(0,E),f.gain.linearRampToValueAtTime(S,E+0.004),f.gain.exponentialRampToValueAtTime(0.0005,E+_),M.connect(f).connect(P);let h=J.createOscillator();h.frequency.value=v*2;let l=J.createGain();l.gain.setValueAtTime(S*0.25,E),l.gain.exponentialRampToValueAtTime(0.0005,E+_*0.4),h.connect(l).connect(P);for(let c of[M,z,h])c.start(E),c.stop(E+_+0.05)}function V(E,B,S){let _=J.createBiquadFilter();_.type="lowpass",_.frequency.value=1100,_.Q.value=0.4;let P=J.createGain();P.gain.setValueAtTime(0,E),P.gain.linearRampToValueAtTime(0.05,E+0.35),P.gain.setValueAtTime(0.05,E+S-0.2),P.gain.linearRampToValueAtTime(0,E+S+0.25),_.connect(P).connect(Q);for(let v of B)for(let M of[-7,7]){let z=J.createOscillator();z.type="sawtooth",z.frequency.value=OQ(v),z.detune.value=M,z.connect(_),z.start(E),z.stop(E+S+0.3)}}function D(E,B,S){let _=J.createOscillator();_.type="triangle",_.frequency.value=OQ(B);let P=J.createGain();P.gain.setValueAtTime(0,E),P.gain.linearRampToValueAtTime(0.22,E+0.01),P.gain.exponentialRampToValueAtTime(0.01,E+S),_.connect(P).connect(Q),_.start(E),_.stop(E+S+0.05)}function O(E,B,{type:S="highpass",freq:_=6000,q:P=0.7,vel:v=0.08,dest:M=Q,sweep:z}={}){let T=J.createBufferSource();T.buffer=Y;let f=J.createBiquadFilter();if(f.type=S,f.frequency.setValueAtTime(_,E),z)f.frequency.exponentialRampToValueAtTime(z,E+B);f.Q.value=P;let h=J.createGain();h.gain.setValueAtTime(v,E),h.gain.exponentialRampToValueAtTime(0.0005,E+B),T.connect(f).connect(h).connect(M),T.start(E,Math.random()*1.5),T.stop(E+B+0.02)}function R(E){let B=[],S=0;for(let[_,P]of E.melody){let v=Math.floor(S/E.bar+0.000001);(B[v]||=[]).push({m:_,at:S-v*E.bar,d:P}),S+=P}return B}function N(){let E=J4[U.song];if(!U.events)U.events=R(E);let B=60/E.bpm,S=U.time,_=eH[E.chords[U.bar]],P=E.bar*B;if(V(S,_.v,P),E.bar===4)D(S,_.b,B*1.8),D(S+B*2,_.b+7,B*1.8);else D(S,_.b,P*0.9);for(let v of U.events[U.bar]||[]){if(v.m===null)continue;G(S+v.at*B,v.m+E.oct,0.2,Math.max(1.2,v.d*B*2))}if(E.jingle)for(let v=0;v<E.bar;v++)O(S+(v+0.5)*B,0.12,{vel:0.05});if(U.time+=P,U.bar++,U.bar>=E.chords.length)U.song=(U.song+1)%J4.length,U.bar=0,U.events=null,U.time+=B*2}function F(){if(!J)return;while(U.time<J.currentTime+0.6)N()}function C(){if(!J||H)return;U.time=J.currentTime+0.2,H=setInterval(F,120),F()}return{init(){if(q(),J?.state==="suspended")J.resume();C()},get musicOn(){return X},toggleMusic(){if(X=!X,J)Q.gain.setTargetAtTime(X&&!K?0.42:0,J.currentTime,0.3);return X},duck(E){if(K=E,J)Q.gain.setTargetAtTime(X&&!E?0.42:X?0.04:0,J.currentTime,0.5)},rumble(E=4){if(!J)return;let B=J.currentTime;O(B,E,{type:"lowpass",freq:160,sweep:60,q:1.2,vel:0.7,dest:$});let S=J.createOscillator();S.frequency.setValueAtTime(42,B),S.frequency.linearRampToValueAtTime(30,B+E);let _=J.createGain();_.gain.setValueAtTime(0.0001,B),_.gain.exponentialRampToValueAtTime(0.35,B+E*0.3),_.gain.exponentialRampToValueAtTime(0.001,B+E),S.connect(_).connect($),S.start(B),S.stop(B+E+0.05)},roar(){if(!J)return;let E=J.currentTime,B=J.createOscillator();B.type="sawtooth",B.frequency.setValueAtTime(95,E),B.frequency.exponentialRampToValueAtTime(48,E+1.5);let S=J.createBiquadFilter();S.type="lowpass",S.frequency.setValueAtTime(900,E),S.frequency.exponentialRampToValueAtTime(250,E+1.5);let _=J.createGain();_.gain.setValueAtTime(0.0001,E),_.gain.exponentialRampToValueAtTime(0.28,E+0.15),_.gain.exponentialRampToValueAtTime(0.001,E+1.6),B.connect(S).connect(_).connect($),B.start(E),B.stop(E+1.7),O(E,1.3,{type:"bandpass",freq:400,sweep:150,q:0.8,vel:0.25,dest:$})},chime(){if(!J)return;let E=J.currentTime;[84,88,91,96].forEach((B,S)=>G(E+S*0.07,B,0.18,1.4,$))},magic(){if(!J)return;let E=J.currentTime;[79,83,86,91,95,98].forEach((B,S)=>G(E+S*0.09,B,0.12,1.6,$)),O(E,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;O(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let E=J.currentTime;O(E,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let B=J.createOscillator();B.frequency.setValueAtTime(110,E),B.frequency.exponentialRampToValueAtTime(35,E+0.5);let S=J.createGain();S.gain.setValueAtTime(0.4,E),S.gain.exponentialRampToValueAtTime(0.001,E+0.6),B.connect(S).connect($),B.start(E),B.stop(E+0.65);for(let _=0;_<14;_++)O(E+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(E){if(!J)return;let B=J.currentTime;for(let S=0;S<E*4;S++){let _=B+S*0.25+Math.random()*0.04,P=Math.sin(S/(E*4)*Math.PI);if(O(_,0.14,{freq:6500,vel:0.09*P,dest:$}),S%2===0)G(_,96+(S%4?4:0),0.05*P,0.4,$)}},step(){if(!J)return;O(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},blip(E){if(!J)return;let B=J.currentTime;if(E==="good")G(B,88,0.12,0.6,$);else if(E==="great")[88,92,95,100].forEach((S,_)=>G(B+_*0.06,S,0.12,0.9,$));else if(E==="tick")G(B,81,0.1,0.4,$);else if(E==="miss")O(B,0.18,{type:"lowpass",freq:900,vel:0.12,dest:$});else{let S=J.createOscillator();S.type="square",S.frequency.setValueAtTime(180,B),S.frequency.exponentialRampToValueAtTime(70,B+0.25);let _=J.createGain();_.gain.setValueAtTime(0.08,B),_.gain.exponentialRampToValueAtTime(0.001,B+0.3),S.connect(_).connect($),S.start(B),S.stop(B+0.32)}},boing(){if(!J)return;let E=J.currentTime,B=J.createOscillator();B.type="triangle",B.frequency.setValueAtTime(220,E),B.frequency.exponentialRampToValueAtTime(880,E+0.12),B.frequency.exponentialRampToValueAtTime(330,E+0.45);let S=J.createOscillator();S.frequency.value=14;let _=J.createGain();_.gain.value=40,S.connect(_).connect(B.frequency);let P=J.createGain();P.gain.setValueAtTime(0.0001,E),P.gain.exponentialRampToValueAtTime(0.2,E+0.03),P.gain.exponentialRampToValueAtTime(0.001,E+0.6),B.connect(P).connect($);for(let v of[B,S])v.start(E),v.stop(E+0.65)},fireCast(){if(!J)return;let E=J.currentTime;O(E,0.7,{type:"bandpass",freq:300,sweep:1800,q:0.8,vel:0.3,dest:$}),O(E,0.9,{type:"lowpass",freq:400,sweep:120,vel:0.25,dest:$})},thunder(){if(!J)return;let E=J.currentTime;O(E,0.25,{type:"highpass",freq:2500,vel:0.5,dest:$}),O(E+0.05,2.6,{type:"lowpass",freq:700,sweep:60,q:0.7,vel:0.8,dest:$});for(let B=0;B<6;B++)O(E+0.1+Math.random()*0.4,0.06,{freq:3000,vel:0.2,dest:$})},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var F5=(J)=>document.getElementById(J);function N0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var JU=null;function V5(...J){let Z=F5("modalBody");Z.replaceChildren(...J),F5("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function d8(){F5("modal").hidden=!0,JU?.()}function w6(){return!F5("modal").hidden}F5("modalClose").addEventListener("click",d8);F5("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")d8()});var Q4;function c8(J,Z=2600){let Q=F5("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(Q4),Q4=setTimeout(()=>Q.hidden=!0,Z)}var C7=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],lJ={to:20,from:20,msg:300};function ZU(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function RQ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(K)=>K.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(K,H)=>typeof K==="string"?K.slice(0,H):"",X={to:Y(W.to,lJ.to),from:Y(W.from,lJ.from),msg:Y(W.msg,lJ.msg),d:Y(W.d,10)};if(!C7.some((K)=>K.id===X.d))X.d="night";return X.msg?X:null}catch{return null}}function $4(J){return`${location.href.split("#")[0]}#card=${ZU(J)}`}function dJ(J,Z){let Q=F5("cardView"),$=F5("card3d");$.classList.remove("open");let W=C7.find((Y)=>Y.id===J.d)||C7[0];F5("ccFront").className=`cc-front ${W.css}`,F5("ciTo").textContent=J.to?`${J.to}에게`:"",F5("ciMsg").textContent=J.msg,F5("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),F5("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var cJ=lJ,A8={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var T6=Math.PI*2,I5=(J)=>document.getElementById(J),k9={gifts:{title:"\uD83C\uDF81 선물 받기",rule:"하늘에서 떨어지는 선물 아래로 달려가 받으세요. 바닥의 동그라미가 떨어질 자리예요. 금 선물 +5, 선물 +1, 석탄 −3. 제한 시간 40초!"},boss:{title:"\uD83D\uDC79 트리 마왕",rule:"구슬을 깨우면 트리가 마왕으로 변해요! 클릭·탭·F 로 눈덩이를 던지고, 1·2·3 마법(얼음 창·별빛 폭발·눈꽃 방패)으로 싸우세요. 날아오는 불덩이와 바닥의 붉은 원(불씨 비)을 피하세요. 하트 5개, 제한 시간 2분."},duel:{title:"⚔️ 눈싸움 결투",rule:"요정과 1:1 눈싸움! 클릭·탭 또는 F 키로 눈덩이를 던지고, WASD로 옆으로 피하거나 Space로 점프해서 피하세요. 가로등 뒤에 숨을 수도 있어요. 하트 5개를 먼저 다 잃으면 져요. 제한 시간 90초."},snowball:{title:"☃️ 눈덩이 과녁",rule:"화면을 클릭(탭)한 곳으로 눈덩이가 날아가요. 과녁 가운데일수록 점수가 높아요 (3·2·1점). 눈덩이 20개, 제한 시간 45초!"}};function W4({scene:J,camera:Z,world:Q,player:$,cam:W,effects:Y,audio:X,setFacing:K,npcs:H,fx:U}){let q=null,G=I5("mgHud");function V(){if(!q){G.hidden=!0;return}G.hidden=!1,I5("mgTitle").textContent=k9[q.kind].title;let I=(x)=>"❤".repeat(Math.max(0,x))+"♡".repeat(Math.max(0,5-x));if(q.kind==="boss"){let x=Math.ceil(q.bossHp/x9*10);I5("mgScore").textContent=`나 ${I(q.hp)}  ·  마왕 ${"■".repeat(Math.max(0,x))}${"□".repeat(10-Math.max(0,x))}`,I5("mgTime").textContent=q.phase==="fight"?`${Math.ceil(q.fightTime)}초`:"",I5("mgCount").textContent=q.phase==="count"?q.phaseT<2?String(3-Math.floor(q.phaseT*1.5)):"싸워라!":q.phase==="rise"&&q.phaseT>2.5?"마왕이 깨어났다!":"",I5("mgCount").hidden=!I5("mgCount").textContent;return}I5("mgScore").textContent=q.kind==="duel"?`나 ${I(q.hp)}  vs  ${I(q.foeHp)} ${q.foe.name}`:`${q.score}점`;let w=q.kind==="snowball"?` · 눈덩이 ${q.balls}`:"";I5("mgTime").textContent=q.count>0?"":`${Math.ceil(q.time)}초${w}`,I5("mgCount").textContent=q.count>0?q.count>1?String(Math.floor(q.count)):"시작!":"",I5("mgCount").hidden=q.count<=0}I5("mgQuit").addEventListener("click",()=>N(!0));function D(I,w,x){if(Math.hypot(I,w)>29)return!0;return Q.colliders.some((b)=>Math.hypot(I-b.x,w-b.z)<b.r+x)}function O(I){if(I==="duel")return M();if(I==="boss")return d();let w=A8.get(`best.${I}`,0),x=N0("button",{class:"btn-primary",type:"button",text:"시작하기"});x.addEventListener("click",()=>{d8(),R(I)}),V5(N0("h2",{text:k9[I].title}),N0("p",{class:"lead",text:k9[I].rule}),N0("p",{class:"lead",text:w?`\uD83C\uDFC6 내 최고 기록: ${w}점`:"\uD83C\uDFC6 아직 기록이 없어요"}),N0("div",{class:"row end"},x))}function R(I,w){if(q={kind:I,score:0,time:I==="gifts"?40:I==="duel"?90:45,count:3.99,items:[],spawn:0,balls:20},I==="gifts")h0();else if(I==="duel")z(w);else if(I==="boss")a();else u0();V()}function N(I=!1){if(!q)return;let w=q;if(F(w),q=null,V(),I)return;if(w.kind==="duel")return c(w);if(w.kind==="boss")return J8(w);let x=`best.${w.kind}`,b=A8.get(x,0),g=w.score>b;if(g)A8.set(x,w.score);X.chime();let n=N0("button",{class:"btn-primary",type:"button",text:"다시 하기"});n.addEventListener("click",()=>{d8(),R(w.kind)});let W0=N0("button",{class:"btn-ghost",type:"button",text:"닫기"});if(W0.addEventListener("click",d8),V5(N0("h2",{text:g?"\uD83C\uDFC6 최고 기록 달성!":"게임 끝!"}),N0("p",{class:"mg-score",text:`${w.score}점`}),N0("p",{class:"lead",style:"text-align:center",text:g?`이전 최고 기록 ${b}점을 넘었어요!`:`최고 기록 ${Math.max(b,w.score)}점`}),N0("div",{class:"row end"},W0,n)),g)Y.fireworksShow(new A($.pos.x,0,$.pos.z))}function F(I){for(let w of I.items)if(J.remove(w.mesh),w.marker)J.remove(w.marker);for(let w of I.targets||[])J.remove(w.g);for(let w of I.snowballs||[])J.remove(w.mesh);for(let w of I.shots||[])J.remove(w.mesh);for(let w of I.fireballs||[])J.remove(w.mesh);for(let w of I.markers||[])J.remove(w.mesh);if(I.kind==="boss")Q.setDemon(0),Q.panic=!1,W.lookUp=0,W.pitch=0.3,X.duck(!1);if(I.foe)I.foe.npc.dueling=!1,I.foe.npc.wait=1.5}let C={라온:{speed:3,cd:1.6,err:1.1,dodge:0.15,stars:1},열매:{speed:3.4,cd:1.5,err:1,dodge:0.25,stars:1},마중배:{speed:3.6,cd:1.35,err:0.85,dodge:0.3,stars:2},시쟁이:{speed:3.8,cd:1.25,err:0.8,dodge:0.35,stars:2},봉구리:{speed:4.4,cd:1.15,err:0.65,dodge:0.45,stars:3},라비나:{speed:4.6,cd:0.95,err:0.45,dodge:0.55,stars:3}},E={speed:3.5,cd:1.3,err:0.8,dodge:0.3,stars:2},B=new A(0,0,-11.5),S=6.3,_=9.8,P=new s0(0.17,14,10),v=new k0({color:"#f4f8ff",roughness:0.9,emissive:"#bcd6ff",emissiveIntensity:0.25});function M(){let I=N0("div",{class:"duel-list"});H.forEach((w,x)=>{let b=C[w.name]||E,g=A8.get(`duelWins.${w.name}`,0),n=N0("button",{type:"button",class:"duel-foe"},N0("b",{text:w.name}),N0("span",{class:"stars",text:"★".repeat(b.stars)+"☆".repeat(3-b.stars)}),N0("small",{text:g?`${g}승`:""}));n.addEventListener("click",()=>{d8(),R("duel",x)}),I.append(n)}),V5(N0("h2",{text:k9.duel.title}),N0("p",{class:"lead",text:k9.duel.rule}),N0("p",{class:"lead",style:"margin-bottom:8px",text:"누구와 겨룰까요?"}),I)}function z(I){let w=H[I];w.dueling=!0,q.foe={npc:w,name:w.name,elf:w.elf,stat:C[w.name]||E,vel:new A,strafe:1,strafeT:1},q.hp=5,q.foeHp=5,q.cd=0,q.foeCd=1.5,q.shots=[],$.pos.set(B.x-4,0,B.z),w.elf.position.set(B.x+4,0,B.z),W.pitch=0.22,W.dist=7.5,q.update=l}function T(I,w,x){let b=Math.max(0.4,I.distanceTo(w)/14),g=w.clone().sub(I).divideScalar(b);g.y+=0.5*_*b;let n=new s(P,v);n.castShadow=!0,n.position.copy(I),J.add(n),q.shots.push({mesh:n,v:g,owner:x,dodgeChecked:!1}),X.whoosh()}function f(I,w=S){let x=I.x-B.x,b=I.z-B.z,g=Math.hypot(x,b);if(g>w)I.x=B.x+x/g*w,I.z=B.z+b/g*w;for(let n of Q.colliders){let W0=I.x-n.x,t=I.z-n.z,f0=n.r+0.4,y0=Math.hypot(W0,t);if(y0<f0&&y0>0.000001)I.x=n.x+W0/y0*f0,I.z=n.z+t/y0*f0}}function h(){if(!q||q.kind!=="duel"||q.count>0||q.cd>0)return;let I=q.foe.elf.position;T($.pos.clone().setY($.pos.y+1.6),new A(I.x,1.1,I.z),"me"),q.cd=0.55}function l(I){let w=q.foe,x=w.elf.position,b=w.stat;w.stun=Math.max(0,(w.stun||0)-I);let g=x.x-$.pos.x,n=x.z-$.pos.z,W0=Math.atan2(-g,-n)-W.yaw;if(W0=Math.atan2(Math.sin(W0),Math.cos(W0)),W.yaw+=W0*(1-Math.exp(-I*5)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(g,n));f($.pos),q.cd-=I;let t=$.pos.clone().sub(x).setY(0),f0=t.length();t.normalize();let y0=new A(-t.z,0,t.x).multiplyScalar(w.strafe),j8=f0<5?-1:f0>9?1:0;if(w.strafeT-=I,w.strafeT<=0)w.strafe=Math.random()<0.5?-1:1,w.strafeT=0.6+Math.random()*1.4;let v5=y0.multiplyScalar(w.stun>0?0:b.speed).addScaledVector(t,j8*b.speed*0.6);if(w.vel.lerp(v5,1-Math.exp(-I*6)),x.addScaledVector(w.vel,I),f(x),w.elf.rotation.y=Math.atan2($.pos.x-x.x,$.pos.z-x.z),I6(w.elf,I,Math.min(1,w.vel.length()/5)),w.npc.wait=1,q.foeCd-=I,q.foeCd<=0&&!(w.stun>0)){let T8=x.clone().setY(1.6),f8=Math.max(0.4,T8.distanceTo($.pos)/14),V8=$.pos.clone().addScaledVector($.vel,f8*0.7);V8.x+=(Math.random()-0.5)*2*b.err,V8.z+=(Math.random()-0.5)*2*b.err,V8.y=1.1,T(T8,V8,"foe"),q.foeCd=b.cd*(0.8+Math.random()*0.5)}for(let T8=q.shots.length-1;T8>=0;T8--){let f8=q.shots[T8];f8.v.y-=_*I,f8.mesh.position.addScaledVector(f8.v,I);let V8=f8.mesh.position,e8=f8.owner==="me"?x:$.pos,Y6=V8.x-e8.x,X5=V8.z-e8.z;if(f8.owner==="me"&&!f8.dodgeChecked&&Math.hypot(Y6,X5)<4){if(f8.dodgeChecked=!0,Math.random()<b.dodge)w.strafe*=-1,w.strafeT=0.8,w.vel.multiplyScalar(-1)}let L5=!1;if(Math.hypot(Y6,X5)<0.55&&V8.y>e8.y+0.1&&V8.y<e8.y+2.1){if(f8.owner==="me")q.foeHp--;else if(!y6(V8)){J.remove(f8.mesh),q.shots.splice(T8,1);continue}Y.sparkle(V8,f8.owner==="me"?new X0(2.4,1.8,0.6):new X0(2.2,0.5,0.5),40),X.blip(f8.owner==="me"?"great":"bad");let u5=f8.v.clone().setY(0).normalize().multiplyScalar(0.6);e8.add(u5),L5=!0}else if(V8.y<0.05)Y.sparkle(V8.setY(0.1),new X0(0.9,0.95,1.1),12),L5=!0;if(L5)J.remove(f8.mesh),q.shots.splice(T8,1)}if(q.hp<=0||q.foeHp<=0)q.time=0}function c(I){let w=I.foeHp<I.hp,x=I.foeHp===I.hp,b=I.foe.name;if(w)A8.set(`duelWins.${b}`,A8.get(`duelWins.${b}`,0)+1);X.chime();let g=H.indexOf(I.foe.npc),n=N0("button",{class:"btn-primary",type:"button",text:"다시 겨루기"});n.addEventListener("click",()=>{d8(),R("duel",g)});let W0=N0("button",{class:"btn-ghost",type:"button",text:"다른 상대"});if(W0.addEventListener("click",M),V5(N0("h2",{text:w?`\uD83C\uDFC6 ${b}에게 이겼어요!`:x?"\uD83E\uDD1D 무승부!":`\uD83D\uDE35 ${b}에게 졌어요`}),N0("p",{class:"mg-score",text:`${I.hp} : ${I.foeHp}`}),N0("p",{class:"lead",style:"text-align:center",text:`${b} 상대 ${A8.get(`duelWins.${b}`,0)}승`}),N0("div",{class:"row end"},W0,n)),w)Y.fireworksShow(new A($.pos.x,0,$.pos.z))}let r=["#c8102e","#2d7d46","#2559c9","#9b2fae","#f2f2f2"],V0=new C8(0.7,0.6,0.7),o=new C8(0.72,0.62,0.14),q0=new k0({color:"#ffd36b",metalness:0.5,roughness:0.35}),L0=r.map((I)=>new k0({color:I,roughness:0.5})),n0=new k0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:1.6,metalness:0.8,roughness:0.25}),o0=new k0({color:"#1c1c22",roughness:0.9}),K0=new vJ(0.4,0),M0=new B6(0.75,1,32).rotateX(-Math.PI/2);function c0(I){let w;if(I==="coal")w=new s(K0,o0);else{w=new S0,w.add(new s(V0,I==="gold"?n0:L0[Math.floor(Math.random()*L0.length)]));let g=new s(o,I==="gold"?L0[0]:q0),n=g.clone();n.rotation.y=Math.PI/2,w.add(g,n)}w.traverse((g)=>g.castShadow=!0);let b=new s(M0,new U8({color:I==="coal"?"#ff4a4a":I==="gold"?"#ffd36b":"#ffffff",transparent:!0,opacity:0.2,depthWrite:!1}));return{mesh:w,marker:b}}function h0(){q.update=i0}function A0(){let I,w,x=0;do{let f0=Math.random()*T6,y0=1.5+Math.random()*5.5;I=$.pos.x+Math.cos(f0)*y0,w=$.pos.z+Math.sin(f0)*y0}while(D(I,w,0.9)&&++x<12);if(x>=12)return;let b=Math.random(),g=b<0.1?"gold":b<0.32?"coal":"gift",{mesh:n,marker:W0}=c0(g),t=13;n.position.set(I,t,w),W0.position.set(I,0.05,w),J.add(n,W0),q.items.push({type:g,mesh:n,marker:W0,x:I,z:w,y:t,vy:-(4.2+Math.random()*1.2+(40-q.time)*0.06),spin:(Math.random()-0.5)*4})}function i0(I){if(q.spawn-=I,q.spawn<=0)A0(),q.spawn=0.95-(40-q.time)*0.012;for(let w=q.items.length-1;w>=0;w--){let x=q.items[w];x.y+=x.vy*I,x.mesh.position.y=x.y,x.mesh.rotation.y+=x.spin*I,x.marker.material.opacity=0.2+0.7*(1-x.y/13);let b=Math.hypot($.pos.x-x.x,$.pos.z-x.z),g=!1;if(x.y<2.3&&x.y>0.3&&b<1.25){let n=x.type==="gold"?5:x.type==="coal"?-3:1;q.score=Math.max(0,q.score+n);let W0=x.type==="coal"?new X0(0.6,0.6,0.6):x.type==="gold"?new X0(2.4,1.8,0.6):new X0(1.8,1.8,2);Y.sparkle(x.mesh.position,W0,x.type==="gold"?80:36),X.blip(n>0?n>1?"great":"good":"bad"),g=!0}else if(x.y<=0.3)Y.sparkle(new A(x.x,0.3,x.z),new X0(0.9,0.95,1.1),14),g=!0;if(g)J.remove(x.mesh,x.marker),q.items.splice(w,1)}}let W8=U5(256,256,(I)=>{["#c8102e","#f6efe2","#c8102e","#f6efe2","#ffd36b"].forEach((x,b)=>{I.fillStyle=x,I.beginPath(),I.arc(128,128,126-b*25,0,T6),I.fill()})}),a0=new k0({map:W8,roughness:0.6}),D0=new k0({color:"#5a361f",roughness:0.8}),P0=new k0({color:"#f4f8ff",roughness:0.9}),y=new s0(0.16,14,10),x0=0.8,z0=new YQ;function u0(){let I=Q.hotspots.find((x)=>x.id==="snowball").pos,w=I.clone().setY(0).normalize();q.station=I.clone().addScaledVector(w,1.6),q.out=w,q.side=new A(-w.z,0,w.x),$.pos.copy(q.station),W.yaw=Math.atan2(-w.x,-w.z),W.pitch=0.18,W.dist=6,K(Math.atan2(w.x,w.z)),q.targets=[],q.snowballs=[];for(let x=0;x<5;x++)q.targets.push(Q0(x));q.update=Y0}function R0(I){let w,x=0;do w=q.station.clone().addScaledVector(q.out,6+Math.random()*9).addScaledVector(q.side,(Math.random()-0.5)*12);while(D(w.x,w.z,1.2)&&++x<20);I.base.copy(w),I.height=1.2+Math.random()*1.4,I.moving=Math.random()<0.45,I.amp=1+Math.random()*2,I.speed=0.8+Math.random()*1.2,I.phase=Math.random()*T6,I.alive=!0,I.respawn=0,I.g.visible=!0,I.g.scale.setScalar(0.01)}function Q0(){let I=new S0,w=new s(new G5(x0,40),a0);w.position.z=0.06;let x=new s(new R8(x0+0.05,x0+0.05,0.1,40),D0);x.rotation.x=Math.PI/2;let b=new s(new R8(0.06,0.08,1,8),D0);b.name="post",I.add(w,x,b),I.traverse((n)=>n.castShadow=!0),J.add(I);let g={g:I,board:w,post:b,base:new A};return R0(g),g}function H0(I,w){let x=I.base.clone();if(I.moving)x.addScaledVector(q.side,Math.sin(w*I.speed+I.phase)*I.amp);return x.y=I.height,x}function Y0(I,w){for(let x of q.targets){if(!x.alive){if(x.respawn-=I,x.respawn<=0)R0(x);continue}let b=H0(x,w);x.g.position.copy(b),x.g.lookAt(q.station.x,b.y,q.station.z);let g=x.post;g.scale.y=b.y,g.position.set(0,-b.y/2,0),x.g.scale.setScalar(Math.min(1,x.g.scale.x+I*4))}for(let x=q.snowballs.length-1;x>=0;x--){let b=q.snowballs[x];b.t+=I/b.dur;let g=Math.min(1,b.t);if(b.mesh.position.lerpVectors(b.from,b.to,g),b.mesh.position.y+=Math.sin(g*Math.PI)*b.arc,g>=1)J.remove(b.mesh),q.snowballs.splice(x,1),j(b,w)}if(q.balls<=0&&q.snowballs.length===0)q.time=0}function j(I,w){Y.sparkle(I.to,new X0(1.6,1.7,1.9),22);for(let x of q.targets){if(!x.alive)continue;let b=H0(x,w),g=q.station.clone().setY(b.y).sub(b).normalize(),n=I.to.clone().sub(b),W0=Math.abs(n.dot(g)),t=n.addScaledVector(g,-n.dot(g)).length();if(W0<0.6&&t<x0){let f0=t<x0*0.25?3:t<x0*0.6?2:1;q.score+=f0,x.alive=!1,x.respawn=1,x.g.visible=!1,Y.sparkle(b,f0===3?new X0(2.4,1.8,0.6):new X0(2.2,0.6,0.6),30+f0*20),X.blip(f0===3?"great":"good");return}}X.blip("miss")}function L(I,w){if(q.count>0||q.balls<=0)return;let x=new $0(I/innerWidth*2-1,-(w/innerHeight)*2+1);z0.setFromCamera(x,Z);let b=q.targets.filter((y0)=>y0.alive).map((y0)=>y0.board),g=z0.intersectObjects(b,!1)[0],n;if(g)n=g.point.clone();else{let y0=new m5(new A(0,1,0),0);if(n=z0.ray.intersectPlane(y0,new A),!n||n.distanceTo($.pos)>30)n=z0.ray.at(20,new A)}let W0=$.pos.clone().add(new A(0,1.6,0)),t=W0.distanceTo(n),f0=new s(y,P0);f0.castShadow=!0,f0.position.copy(W0),J.add(f0),q.snowballs.push({mesh:f0,from:W0,to:n,t:0,dur:Math.max(0.25,t/20),arc:Math.min(2.5,t*0.12)}),q.balls--,K(Math.atan2(n.x-$.pos.x,n.z-$.pos.z)),X.whoosh()}let m=[{id:"ice",name:"얼음 창",icon:"❄️",cd:3},{id:"star",name:"별빛 폭발",icon:"⭐",cd:10},{id:"shield",name:"눈꽃 방패",icon:"\uD83D\uDEE1️",cd:12},{id:"fire",name:"화염구",icon:"\uD83D\uDD25",cd:6},{id:"bolt",name:"천둥 번개",icon:"⚡",cd:9},{id:"meteor",name:"별똥별 비",icon:"☄️",cd:15},{id:"babo",name:"우진이 바보",icon:"\uD83D\uDCE2",cd:3}],e=[0,0,0,0,0,0,0],Z0=[],J0=0,g0=new B8(0.14,1.1,8).rotateX(Math.PI/2),w0=new U8({color:new X0(1.2,2.6,4)}),I0=new s(new xJ(1.35,2),new U8({color:new X0(0.35,0.8,1.4),transparent:!0,opacity:0.28,wireframe:!1,depthWrite:!1,blending:a8})),e0=new s(I0.geometry,new U8({color:new X0(0.8,1.8,3),wireframe:!0,transparent:!0,opacity:0.5,depthWrite:!1}));I0.add(e0),I0.visible=!1,J.add(I0);let B0=new B6(0.85,1,48).rotateX(-Math.PI/2);function p0(){if(q?.kind==="duel"&&q.count<=0){let I=q.foe.elf.position;return{pos:new A(I.x,1.1,I.z),kind:"duel"}}if(q?.kind==="boss"&&q.phase==="fight")return{pos:new A(0,10,0),kind:"boss"};return null}function K8(I){if(e[I]>0)return!1;let w=m[I];e[I]=w.cd;let x=p0(),b=$.pos.clone().setY($.pos.y+1.5);if(w.id==="ice"){let g;if(x)g=x.pos.clone().sub(b).normalize();else g=new A(Math.sin($.facing),0.05,Math.cos($.facing)).normalize();K(Math.atan2(g.x,g.z));let n=new s(g0,w0);n.position.copy(b),n.lookAt(b.clone().add(g)),J.add(n),Z0.push({mesh:n,v:g.multiplyScalar(30),life:1.6}),X.blip("great"),X.whoosh()}else if(w.id==="star"){let g=new s(B0,new U8({color:new X0(3,2.3,0.8),transparent:!0,depthWrite:!1,side:v8}));g.position.copy($.pos).setY($.pos.y+0.2),J.add(g),Z0.push({ring:g,t:0});for(let n=0;n<6;n++)Y.sparkle(b.clone().add(new A((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3)),new X0(3,2.4,0.9),40);if(X.magic(),x?.kind==="boss"&&Math.hypot($.pos.x,$.pos.z)<12)u(5,b.clone().lerp(x.pos,0.6));if(x?.kind==="duel"&&x.pos.distanceTo(b)<7.5)q.foeHp--,q.foe.elf.position.add(x.pos.clone().sub(b).setY(0).normalize().multiplyScalar(2.5)),Y.sparkle(x.pos,new X0(3,2.4,0.9),80)}else if(w.id==="shield")J0=4,X.chime();else if(w.id==="fire")_5(b,x);else if(w.id==="bolt")w7(x);else if(w.id==="babo")q8();else if(w.id==="meteor")T7(x);return!0}let r0=U5(640,260,(I,w,x)=>{I.fillStyle="#fff36b",I.strokeStyle="#1a1a1a",I.lineWidth=10,I.beginPath();let b=18;for(let g=0;g<=b*2;g++){let n=g/(b*2)*Math.PI*2,W0=g%2?0.86:1,t=w/2+Math.cos(n)*(w/2-14)*W0,f0=x/2+Math.sin(n)*(x/2-14)*W0;g?I.lineTo(t,f0):I.moveTo(t,f0)}I.closePath(),I.fill(),I.stroke(),I.font="92px 'Jua', sans-serif",I.textAlign="center",I.textBaseline="middle",I.lineWidth=14,I.strokeStyle="#ffffff",I.strokeText("우진이 바보~!",w/2,x/2+6),I.fillStyle="#e8203a",I.fillText("우진이 바보~!",w/2,x/2+6)}),b0=[];function $8(){if(!("speechSynthesis"in window))return;try{let I=new SpeechSynthesisUtterance("우진이 바보");I.lang="ko-KR",I.pitch=1.8,I.rate=1.05;let w=speechSynthesis.getVoices().find((x)=>x.lang?.toLowerCase().startsWith("ko"));if(w)I.voice=w;speechSynthesis.cancel(),speechSynthesis.speak(I)}catch{}}function q8(){$8(),X.boing();let I=new O6(new Z6({map:r0,transparent:!0,depthWrite:!1,toneMapped:!1,color:new X0(0.9,0.9,0.9)}));I.renderOrder=12,J.add(I),b0.push({s:I,t:0,base:$.pos.clone(),wob:Math.random()*6});let w=$.pos.clone().setY($.pos.y+2.6),x=[new X0(2.4,0.4,0.5),new X0(2.4,2.2,0.4),new X0(0.4,1.6,2.6),new X0(0.6,2.2,0.8)];for(let b=0;b<60;b++){let g=Math.random()*T6;Y.burst(w,new A(Math.cos(g)*4,3+Math.random()*4,Math.sin(g)*4),x[b%4],1+Math.random()*0.6,1.5,5)}if(q?.kind==="duel"&&q.count<=0)q.foe.stun=1.4;for(let b of H)if(!b.dueling&&b.elf.position.distanceTo($.pos)<10)b.wait=Math.max(b.wait,1.5)}function k8(I){for(let w=b0.length-1;w>=0;w--){let x=b0[w];x.t+=I;let g=(x.t<0.25?x.t/0.25:1+Math.sin(x.t*10)*0.04*Math.max(0,1-x.t))*(x.t<0.25?1.25-(0.25-x.t):1);if(x.s.scale.set(4.4*g,1.8*g,1),x.s.position.set($.pos.x,$.pos.y+3.4+x.t*0.6,$.pos.z),x.s.material.rotation=Math.sin(x.t*12+x.wob)*0.08,x.s.material.opacity=x.t>1.8?Math.max(0,1-(x.t-1.8)/0.5):1,x.t>2.3)J.remove(x.s),x.s.material.dispose(),b0.splice(w,1)}}let p=[],O0=new p5("#ffaa55",0,70,1.6);O0.userData.t=9,O0.userData.peak=0,J.add(O0);let U0=new s0(1,24,16),G0=new s0(0.38,16,12),v0=new s0(0.7,16,12),_0=(I,w,x)=>new X0(I,w,x),Q8=[_0(3.5,1.4,0.3),_0(3.2,0.7,0.1),_0(3.5,2.6,0.8),_0(2.4,0.3,0.05)];function w8(I,w,x){O0.position.copy(I).setY(Math.max(I.y,1.5)),O0.color.set(w),O0.userData.t=0,O0.userData.peak=x}function p8(I,w,x=14){if(I?.kind==="boss")return new A($.pos.x,0,$.pos.z).normalize().multiplyScalar(Q.demon.radiusAt(10)+0.3).setY(10);if(I)return I.pos.clone();let b=new A(Math.sin($.facing),0,Math.cos($.facing));return w.clone().addScaledVector(b,x).setY(0)}function E8(I,w,x,b){if(q?.kind==="boss"&&q.phase==="fight"){let g=Math.min(Math.max(I.y,2),Q.demon.top);if(Math.hypot(I.x,I.z)-Q.demon.radiusAt(g)<w)u(x,I)}else if(q?.kind==="duel"&&q.count<=0){let g=q.foe.elf.position;if(Math.hypot(I.x-g.x,I.z-g.z)<w&&I.y<g.y+2.5+w){q.foeHp=Math.max(0,q.foeHp-b);let W0=new A(g.x-I.x,0,g.z-I.z);if(W0.lengthSq()<0.0001)W0.set(1,0,0);g.add(W0.normalize().multiplyScalar(2.2)),X.blip("great")}}}function B5(I,w=1,x=Q8){let b=I.clone();for(let W0=0;W0<220*w;W0++){let t=Math.random()*2-1,f0=Math.random()*T6,y0=Math.sqrt(1-t*t),j8=(6+Math.random()*12)*w;Y.burst(b,new A(y0*Math.cos(f0)*j8,Math.abs(t)*j8*0.9+2,y0*Math.sin(f0)*j8),x[W0%x.length],0.6+Math.random()*0.8,2.4,6)}for(let W0=0;W0<60*w;W0++)Y.burst(b,new A((Math.random()-0.5)*3,6+Math.random()*10,(Math.random()-0.5)*3).multiplyScalar(w),x[2],1.2+Math.random(),1.2,-1);let g=new s(U0,new U8({color:x[0].clone().multiplyScalar(0.8),transparent:!0,depthWrite:!1,blending:a8}));g.position.copy(b),J.add(g),p.push({type:"blast",mesh:g,t:0,dur:0.5,size:4.5*w});let n=new s(B0,new U8({color:x[2].clone(),transparent:!0,depthWrite:!1,side:v8,blending:a8}));n.position.copy(b).setY(Math.max(0.15,b.y-0.5)),J.add(n),p.push({type:"ring",mesh:n,t:0,dur:0.7,size:14*w}),w8(b,x===Q8?"#ff8a3a":"#b98cff",4000*w),U.shake(0.7*w),U.flash("rgba(255,170,80,1)",0.25*w),X.boom()}function _5(I,w){let b=p8(w,I,18).clone().sub(I).normalize();K(Math.atan2(b.x,b.z));let g=new S0;g.add(new s(G0,new U8({color:_0(7,3.2,0.8)}))),g.add(new s(v0,new U8({color:_0(2.4,0.6,0.1),transparent:!0,opacity:0.55,depthWrite:!1,blending:a8}))),g.position.copy(I).addScaledVector(b,0.8),J.add(g),p.push({type:"fire",mesh:g,v:b.multiplyScalar(22),life:1.8}),X.fireCast(),U.shake(0.15)}function v9(I,w,x,b){let g=[I.clone(),w.clone()];for(let n=0;n<x;n++){let W0=[];for(let t=0;t<g.length-1;t++){let f0=g[t].clone().lerp(g[t+1],0.5),y0=g[t].distanceTo(g[t+1]);f0.add(new A((Math.random()-0.5)*y0*b,(Math.random()-0.5)*y0*b*0.3,(Math.random()-0.5)*y0*b)),W0.push(g[t],f0)}W0.push(g[g.length-1]),g=W0}return g}function S5(I,w,x,b=1){let g=[],n=new A(0,1,0);for(let t=0;t<I.length-1;t++){let f0=I[t],y0=I[t+1],j8=f0.distanceTo(y0),v5=new R8(w,w,j8,4,1,!0),T8=new e5().setFromUnitVectors(n,y0.clone().sub(f0).normalize());v5.applyMatrix4(new O8().compose(f0.clone().lerp(y0,0.5),T8,new A(1,1,1))),g.push(v5)}let W0=E7(g);return new s(W0,new U8({color:x,transparent:b<1,opacity:b,depthWrite:!1,blending:a8}))}function J9(I,w){let x=new S0,b=v9(I,w,6,0.32);x.add(S5(b,0.08,_0(2.6,3,4.2))),x.add(S5(b,0.3,_0(0.35,0.5,1.5),0.45));for(let g=0;g<4;g++){let n=b[Math.floor(b.length*(0.15+Math.random()*0.5))],W0=n.clone().add(new A((Math.random()-0.5)*12,-4-Math.random()*8,(Math.random()-0.5)*12)),t=v9(n,W0,4,0.4);x.add(S5(t,0.045,_0(1.8,2.2,3.6)))}return x}function w7(I){let w=$.pos.clone().setY($.pos.y+1.5),x=p8(I,w,12);if(!I)x.y=0;let b=x.clone().add(new A((Math.random()-0.5)*6,38,(Math.random()-0.5)*6)),g=J9(b,x);J.add(g),p.push({type:"bolt",mesh:g,t:0,dur:0.55,from:b,to:x,flick:0}),Y.burst(w,new A(0,2,0),_0(1.5,2.2,4),0.4,3,0,40);for(let W0=0;W0<260;W0++){let t=Math.random(),f0=Math.random()*T6,y0=4+Math.random()*14;Y.burst(x,new A(Math.cos(f0)*y0,t*y0,Math.sin(f0)*y0),W0%3?_0(1.6,2.4,5):_0(4,4.5,6),0.4+Math.random()*0.6,3,4)}let n=new s(B0,new U8({color:_0(1.5,2.2,5),transparent:!0,depthWrite:!1,side:v8,blending:a8}));n.position.copy(x).setY(0.15),J.add(n),p.push({type:"ring",mesh:n,t:0,dur:0.6,size:10}),w8(x,"#9fc8ff",3200),U.flash("rgba(200,220,255,1)",0.35),U.shake(1),X.thunder(),E8(x,3.5,7,2)}function T7(I){let w=$.pos.clone().setY($.pos.y+1.5),x=p8(I,w,12);if(x.y=0,I?.kind==="boss")x.copy(new A($.pos.x,0,$.pos.z).normalize().multiplyScalar(Q.demon.radiusAt(4)+1));for(let b=0;b<9;b++){let g=Math.random()*T6,n=Math.random()*5,W0=x.clone().add(new A(Math.cos(g)*n,0,Math.sin(g)*n));if(I?.kind==="boss")W0.y=2+Math.random()*10;let t=W0.clone().add(new A(-14+Math.random()*4,42,-10+Math.random()*4)),f0=new S0;f0.add(new s(G0,new U8({color:_0(5,3.5,7)}))),f0.add(new s(v0,new U8({color:_0(1.6,0.6,2.6),transparent:!0,opacity:0.6,depthWrite:!1,blending:a8}))),f0.position.copy(t),f0.visible=!1,J.add(f0),p.push({type:"meteor",mesh:f0,from:t,to:W0,t:-b*0.24,dur:0.9})}X.magic(),U.flash("rgba(190,140,255,1)",0.2)}let x6=[_0(2.6,1.2,3.6),_0(3.5,2.6,0.9),_0(1.6,0.8,3.2),_0(3.6,3.2,3.6)];function S7(I){let w=O0.userData;w.t+=I,O0.intensity=w.peak*Math.max(0,1-w.t/0.6)**2;for(let x=p.length-1;x>=0;x--){let b=p[x],g=!1;if(b.type==="fire"){b.life-=I,b.mesh.position.addScaledVector(b.v,I),b.mesh.children[1].scale.setScalar(1+Math.sin(performance.now()/40)*0.15);let n=b.mesh.position;for(let y0=0;y0<10;y0++)Y.burst(n,b.v.clone().multiplyScalar(-0.15).add(new A((Math.random()-0.5)*3,Math.random()*2,(Math.random()-0.5)*3)),Q8[y0%4],0.35+Math.random()*0.3,2,-2);let W0=q?.kind==="boss"&&q.phase==="fight"&&i(n),t=q?.kind==="duel"&&q.count<=0?q.foe.elf.position:null,f0=t&&Math.hypot(n.x-t.x,n.z-t.z)<0.9&&n.y<t.y+2.4;if(W0||f0||n.y<0.2||b.life<=0)B5(n.clone().setY(Math.max(n.y,0.4)),1),E8(n,4,6,1),g=!0}else if(b.type==="meteor"){if(b.t+=I,b.t<0)continue;b.mesh.visible=!0;let n=Math.min(1,b.t/b.dur);b.mesh.position.lerpVectors(b.from,b.to,n*n);let W0=b.mesh.position;for(let t=0;t<6;t++)Y.burst(W0,new A((Math.random()-0.5)*2,4+Math.random()*3,(Math.random()-0.5)*2),x6[t%4],0.5+Math.random()*0.4,1.5,0);if(n>=1)B5(W0.clone().setY(Math.max(W0.y,0.4)),0.55,x6),E8(W0,3,2,1),g=!0}else if(b.type==="bolt"){if(b.t+=I,b.flick+=I,b.flick>0.09&&b.t<b.dur-0.1)b.flick=0,J.remove(b.mesh),b.mesh.traverse((n)=>n.geometry?.dispose()),b.mesh=J9(b.from,b.to),J.add(b.mesh),O0.userData.t=Math.min(O0.userData.t,0.1);if(b.mesh.visible=Math.random()<0.85,b.t>=b.dur)g=!0}else{b.t+=I;let n=Math.min(1,b.t/b.dur);if(b.mesh.scale.setScalar(0.4+(b.size-0.4)*(1-(1-n)**3)),b.mesh.material.opacity=(1-n)**1.5,n>=1)g=!0}if(g)J.remove(b.mesh),b.mesh.traverse((n)=>{n.geometry&&n.geometry!==U0&&n.geometry!==G0&&n.geometry!==v0&&n.geometry!==B0&&n.geometry.dispose(),n.material?.dispose?.()}),p.splice(x,1)}}function y6(I){if(J0>0)return Y.sparkle(I,new X0(0.8,1.8,3),30),X.blip("good"),!1;return q.hp--,!0}function v7(I){for(let w=0;w<e.length;w++)e[w]=Math.max(0,e[w]-I);if(S7(I),k8(I),J0=Math.max(0,J0-I),I0.visible=J0>0,I0.visible)I0.position.copy($.pos).setY($.pos.y+1.1),I0.rotation.y+=I*1.5,I0.material.opacity=0.22+Math.sin(performance.now()/120)*0.05*(J0<1?3:1);for(let w=Z0.length-1;w>=0;w--){let x=Z0[w];if(x.ring){if(x.t+=I,x.ring.scale.setScalar(1+x.t*18),x.ring.material.opacity=Math.max(0,1-x.t/0.6),x.t>0.6)J.remove(x.ring),Z0.splice(w,1);continue}x.life-=I,x.mesh.position.addScaledVector(x.v,I),Y.sparkle(x.mesh.position,new X0(0.8,1.8,3),2);let b=x.mesh.position,g=!1;if(q?.kind==="boss"&&q.phase==="fight"&&i(b))u(2,b),g=!0;else if(q?.kind==="duel"&&q.count<=0){let n=q.foe.elf.position;if(Math.hypot(b.x-n.x,b.z-n.z)<0.7&&b.y>n.y&&b.y<n.y+2.2)q.foeHp--,Y.sparkle(b,new X0(0.8,1.8,3),60),X.blip("great"),g=!0}if(g||x.life<=0||b.y<0){if(!g)Y.sparkle(b,new X0(0.8,1.8,3),20);J.remove(x.mesh),Z0.splice(w,1)}}m.forEach((w,x)=>{let b=j9[x];if(!b)return;b.style.setProperty("--cd",e[x]>0?`${e[x]/w.cd*100}%`:"0%"),b.classList.toggle("ready",e[x]<=0)})}let j9=[...document.querySelectorAll("#magicBar button")];j9.forEach((I,w)=>I.addEventListener("pointerdown",(x)=>{x.preventDefault(),x.stopPropagation(),K8(w)}));let x9=30,j7=new s0(0.45,14,10),x7=new U8({color:new X0(4.5,1.3,0.2)}),k=new B6(0.9,1.3,32).rotateX(-Math.PI/2);function d(){let I=A8.get("bossWins",0),w=N0("button",{class:"btn-primary",type:"button",text:"구슬 깨우기"});w.addEventListener("click",()=>{d8(),R("boss")});let x=N0("button",{class:"btn-ghost",type:"button",text:"그만두기"});x.addEventListener("click",d8),V5(N0("h2",{text:"\uD83D\uDD2E 마왕의 구슬"}),N0("p",{class:"lead",text:"구슬 안에서 무언가 꿈틀거려요… 깨우면 크리스마스 트리가 어둠의 트리 마왕으로 변해요!"}),N0("p",{class:"lead",text:k9.boss.rule}),N0("p",{class:"lead",text:I?`\uD83C\uDFC6 마왕을 ${I}번 물리쳤어요`:"\uD83C\uDFC6 아직 마왕을 물리친 적이 없어요"}),N0("div",{class:"row end"},x,w))}function a(){Object.assign(q,{time:1/0,count:0,phase:"rise",phaseT:0,hp:5,bossHp:x9,shots:[],fireballs:[],markers:[],cd:0,atk:3,rainT:9,fightTime:120,roared:!1}),Q.panic=!0;for(let I of H){let w=Math.atan2(I.elf.position.z,I.elf.position.x);I.target.set(Math.cos(w)*25,0,Math.sin(w)*25),I.wait=0}W.lookUp=4,W.pitch=0.1,W.dist=10,X.duck(!0),X.rumble(4.5),q.update=l0}function i(I){if(I.y<1.5||I.y>Q.demon.top+1)return!1;return Math.hypot(I.x,I.z)<Q.demon.radiusAt(I.y)+0.4}function u(I,w){q.bossHp=Math.max(0,q.bossHp-I),Q.demon.hurt(),Y.sparkle(w,new X0(3,2.2,0.8),30+I*15),X.blip("great")}function C0(I,w,x=15){let b=Math.max(0.5,I.distanceTo(w)/x),g=w.clone().sub(I).divideScalar(b);g.y+=0.5*_*0.6*b;let n=new s(j7,x7);n.position.copy(I),J.add(n),q.fireballs.push({mesh:n,v:g,g:_*0.6})}function j0(I){let w=Math.hypot(I.x,I.z),x=6.6,b=14.4;if(w<6.6&&w>0.0001)I.multiplyScalar(6.6/w);else if(w>14.4)I.multiplyScalar(14.4/w);I.y=Math.max(I.y,0)}function l0(I,w){q.phaseT+=I;let x=Q.demon,b=(g)=>{return g=Math.min(1,Math.max(0,g)),g*g*(3-2*g)};if(q.phase==="rise"){let g=b(q.phaseT/4.5);if(Q.setDemon(g,q.phaseT<4.5?1-g*0.6:0,w),!q.roared&&q.phaseT>2.6)q.roared=!0,X.roar(),x.state.mouth=1,x.state.attack=1;if(q.phaseT>5)q.phase="count",q.phaseT=0}else if(q.phase==="count"){if(Q.setDemon(1,0,w),q.phaseT>2.6)q.phase="fight",q.phaseT=0}else if(q.phase==="fight"){q.fightTime-=I,q.cd-=I;let g=Math.atan2($.pos.x,$.pos.z)-W.yaw;if(g=Math.atan2(Math.sin(g),Math.cos(g)),W.yaw+=g*(1-Math.exp(-I*4)),Math.hypot($.vel.x,$.vel.z)<0.5)K(Math.atan2(-$.pos.x,-$.pos.z));x.faceTo($.pos.x,$.pos.z);let n=1-q.bossHp/x9;if(q.atk-=I,q.atk<=0){let W0=x.mouthPosition().clone(),t=$.vel.clone().multiplyScalar(0.5),f0=$.pos.clone().add(t).add(new A((Math.random()-0.5)*1.6,1,(Math.random()-0.5)*1.6));if(C0(W0,f0),n>0.5)C0(W0,f0.clone().add(new A((Math.random()-0.5)*4,0,(Math.random()-0.5)*4)));x.state.mouth=1,x.state.attack=0.6,X.whoosh(),q.atk=2-n*0.9+Math.random()*0.4}if(q.rainT-=I,q.rainT<=0){for(let W0=0;W0<5+Math.floor(n*4);W0++){let t=Math.random()*T6,f0=Math.random()*4.5,y0=new A($.pos.x+Math.cos(t)*f0,0.06,$.pos.z+Math.sin(t)*f0);j0(y0),y0.y=0.06;let j8=new s(k,new U8({color:new X0(2.5,0.25,0.05),transparent:!0,opacity:0.3,depthWrite:!1}));j8.position.copy(y0),J.add(j8),q.markers.push({mesh:j8,pos:y0,t:0,delay:1.3+W0*0.12})}x.state.attack=1,X.roar(),q.rainT=9-n*3}for(let W0=q.markers.length-1;W0>=0;W0--){let t=q.markers[W0];if(t.t+=I,t.mesh.material.opacity=0.3+0.6*Math.abs(Math.sin(t.t*10)),t.mesh.scale.setScalar(1+Math.min(1,t.t/t.delay)*0.3),t.t>=t.delay){let f0=new s(j7,x7);f0.position.set(t.pos.x,22,t.pos.z),J.add(f0),q.fireballs.push({mesh:f0,v:new A(0,-26,0),g:0,splash:t.mesh}),q.markers.splice(W0,1)}}for(let W0=q.shots.length-1;W0>=0;W0--){let t=q.shots[W0];t.v.y-=_*I,t.mesh.position.addScaledVector(t.v,I);let f0=t.mesh.position;if(i(f0))u(1,f0),J.remove(t.mesh),q.shots.splice(W0,1);else if(f0.y<0.05)Y.sparkle(f0.setY(0.1),new X0(0.9,0.95,1.1),10),J.remove(t.mesh),q.shots.splice(W0,1)}if(q.hp<=0||q.fightTime<=0)q.phase="lose",q.phaseT=0,X.roar();else if(q.bossHp<=0)q.phase="win",q.phaseT=0,X.rumble(3)}else{let g=1-b((q.phaseT-0.8)/2.4);if(Q.setDemon(g,q.phase==="win"?0.8*g:0,w),q.phase==="win"&&Math.random()<0.5)Y.sparkle(new A((Math.random()-0.5)*8,2+Math.random()*16,(Math.random()-0.5)*8),new X0(3,2.4,0.9),40);if(q.phase==="lose")x.state.mouth=1;if(q.phaseT>3.6)q.result=q.phase,q.time=0}for(let g=q.fireballs.length-1;g>=0;g--){let n=q.fireballs[g];n.v.y-=n.g*I,n.mesh.position.addScaledVector(n.v,I);let W0=n.mesh.position;if(Math.random()<0.7)Y.sparkle(W0,new X0(3,0.9,0.15),2);let t=!1;if(q.phase==="fight"&&Math.hypot(W0.x-$.pos.x,W0.z-$.pos.z)<0.85&&W0.y>$.pos.y&&W0.y<$.pos.y+2.2){if(y6(W0))Y.sparkle(W0,new X0(3,0.6,0.1),50),X.blip("bad"),$.pos.add(n.v.clone().setY(0).normalize().multiplyScalar(0.8));t=!0}else if(W0.y<0.1)Y.sparkle(W0.setY(0.2),new X0(3,0.8,0.1),26),t=!0;if(t){if(J.remove(n.mesh),n.splash)J.remove(n.splash);q.fireballs.splice(g,1)}}if(q.phase==="fight"||q.phase==="count")j0($.pos)}function d0(){if(!q||q.kind!=="boss"||q.phase!=="fight"||q.cd>0)return;let I=new A((Math.random()-0.5)*2,9+Math.random()*3,(Math.random()-0.5)*2),w=$.pos.clone().setY($.pos.y+1.6),x=Math.max(0.4,w.distanceTo(I)/16),b=I.clone().sub(w).divideScalar(x);b.y+=0.5*_*x;let g=new s(P,v);g.position.copy(w),J.add(g),q.shots.push({mesh:g,v:b}),q.cd=0.4,X.whoosh()}function J8(I){let w=I.result==="win";if(w){A8.set("bossWins",A8.get("bossWins",0)+1);let g=Math.round(120-I.fightTime),n=A8.get("bossBest",0);if(!n||g<n)A8.set("bossBest",g);Y.fireworksShow(new A(0,0,0))}let x=N0("button",{class:"btn-primary",type:"button",text:"다시 도전"});x.addEventListener("click",()=>{d8(),R("boss")});let b=N0("button",{class:"btn-ghost",type:"button",text:"닫기"});b.addEventListener("click",d8),V5(N0("h2",{text:w?"\uD83C\uDF89 마왕을 물리쳤어요!":"\uD83D\uDE35 마왕에게 졌어요…"}),N0("p",{class:"lead",style:"text-align:center",text:w?`크리스마스 트리가 돌아왔어요! (${Math.round(120-I.fightTime)}초 만에 승리)`:"마왕은 다시 잠들었어요. 마법을 잘 써서 다시 도전해 보세요!"}),N0("p",{class:"lead",style:"text-align:center",text:`\uD83C\uDFC6 지금까지 ${A8.get("bossWins",0)}번 승리${A8.get("bossBest",0)?` · 최단 ${A8.get("bossBest",0)}초`:""}`}),N0("div",{class:"row end"},b,x))}return{get active(){return!!q},debugTargets(){return(q?.targets||[]).filter((I)=>I.alive).map((I)=>{let w=I.g.position.clone().project(Z);return[(w.x+1)/2*innerWidth,(1-w.y)/2*innerHeight]})},get locksMovement(){return q?.kind==="snowball"||q?.kind==="boss"&&q.phase==="rise"},cast:K8,intro:O,quit:()=>N(!0),tap(I,w){if(q?.kind==="snowball")L(I,w);else if(q?.kind==="duel")h();else if(q?.kind==="boss")d0()},update(I,w){if(v7(I),!q)return;if(q.count>0){let x=Math.ceil(q.count);if(q.count-=I,Math.ceil(q.count)!==x&&q.count>0)X.blip("tick");if(q.kind==="snowball")Y0(I,w);V();return}if(q.time-=I,q.update(I,w),V(),q.time<=0)N()}}}var MQ={deer:{name:"순록",icon:"\uD83E\uDD8C",speed:10,run:14,accel:8,jump:9.5,seat:1.25,desc:"빠르게 달리고 높이 뛰어요"},sled:{name:"눈썰매",icon:"\uD83D\uDEF7",speed:13,run:17,accel:1.8,jump:5,seat:-0.2,desc:"제일 빠르지만 미끄러워요"},cloud:{name:"구름",icon:"☁️",speed:9,run:13,accel:4,jump:0,seat:0.15,fly:!0,desc:"Space(점프)를 누르고 있으면 날아올라요"}};function w9(J,Z={}){return new k0({color:J,roughness:0.6,...Z})}function QU(){let J=new S0,Z=_7(!1);Z.scale.setScalar(1.3),Z.rotation.y=-Math.PI/2,J.add(Z);let Q=new s(new C8(0.75,0.14,0.62),w9("#c8102e",{roughness:0.5}));Q.position.set(0,1.86,-0.1),J.add(Q);let $=new s(new C8(0.95,0.04,0.8),w9("#2d7d46",{roughness:0.8}));$.position.set(0,1.8,-0.1),J.add($);let W=new s(new s0(0.09,10,8),w9("#f2c14e",{metalness:1,roughness:0.25}));W.position.set(0,1.75,0.95),J.add(W);let Y=Z.children.filter((X)=>X.geometry?.type==="CylinderGeometry"&&X.position.y<0.6);return J.traverse((X)=>X.castShadow=!0),{group:J,animate(X,K){let H=Math.min(1,K/10);Y.forEach((U,q)=>U.rotation.z=Math.sin(X*14+(q%2?Math.PI:0)+(q>1?0.6:0))*0.6*H),Z.position.y=Math.abs(Math.sin(X*7))*0.15*H,Z.rotation.x=Math.sin(X*7)*0.05*H,W.rotation.z=Math.sin(X*14)*0.6*H}}}function $U(){let J=new S0,Z=w9("#b8432f",{roughness:0.45}),Q=w9("#f2c14e",{metalness:1,roughness:0.25}),$=new s(new C8(0.95,0.1,1.9),Z);$.position.y=0.38,J.add($);for(let Y of[1,-1]){for(let U of[0.6,-0.6]){let q=new s(new R8(0.03,0.03,0.28,6),Q);q.position.set(Y*0.38,0.22,U),J.add(q)}let X=new s(new C8(0.06,0.05,2.1),Q);X.position.set(Y*0.38,0.06,-0.05),J.add(X);let K=new s(new F8(0.22,0.03,6,16,Math.PI*1.2),Q);K.rotation.y=Math.PI/2,K.position.set(Y*0.38,0.28,1),J.add(K);let H=new s(new C8(0.05,0.05,1.5),Z);H.position.set(Y*0.45,0.55,-0.1),J.add(H)}let W=new s(new F8(0.3,0.02,6,20,Math.PI),w9("#e8d9b0",{roughness:0.9}));return W.position.set(0,0.45,1.05),W.rotation.x=-0.4,J.add(W),J.traverse((Y)=>Y.castShadow=!0),{group:J,animate(Y,X){J.children[0].rotation.z=Math.sin(Y*9)*0.015*Math.min(1,X/8)}}}function WU(){let J=new S0,Z=new k0({color:"#f4f8ff",roughness:0.95,emissive:"#9fc4ff",emissiveIntensity:0.25}),Q=[[0,0.3,0,0.6],[0.5,0.2,0.15,0.45],[-0.5,0.22,0.1,0.47],[0.2,0.18,-0.45,0.42],[-0.25,0.2,-0.4,0.44],[0.1,0.5,0.1,0.4],[0,0.15,0.5,0.38]];for(let[Y,X,K,H]of Q){let U=new s(new s0(H,18,14),Z);U.position.set(Y,X,K),U.scale.y=0.7,J.add(U)}let $=[],W=new U8({color:new X0(3,2.6,1.2)});for(let Y=0;Y<5;Y++){let X=new s(new s6(0.06),W);X.userData.a=Y/5*Math.PI*2,J.add(X),$.push(X)}return J.children.forEach((Y)=>Y.castShadow=Y.material===Z),{group:J,animate(Y){J.children[0].position.y=0.3+Math.sin(Y*2)*0.03;for(let X of $){let K=X.userData.a+Y*1.5;X.position.set(Math.cos(K)*0.95,0.25+Math.sin(Y*3+X.userData.a)*0.15,Math.sin(K)*0.95),X.rotation.y+=0.05}}}}var YU={deer:QU,sled:$U,cloud:WU};function Y4(J){let Z=YU[J]();return{id:J,...MQ[J],...Z}}var y8=(J)=>document.getElementById(J),zQ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),P7=(J)=>y8("loadBar").style.width=`${Math.round(J*100)}%`,X4=location.hash.startsWith("#card=")?RQ(location.hash.slice(6)):null;if(X4)dJ(X4);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?RQ(location.hash.slice(6)):null;if(J)d8(),dJ(J)});var e6=matchMedia("(pointer: coarse)").matches,O5=A8.get("lowQuality",e6),j6=y8("scene"),z5=new lZ({canvas:j6,antialias:!1,powerPreference:"high-performance"});z5.setPixelRatio(Math.min(devicePixelRatio,O5?1.25:2));z5.setSize(innerWidth,innerHeight);z5.toneMapping=BJ;z5.toneMappingExposure=1.05;z5.shadowMap.enabled=!0;z5.shadowMap.type=m$;var R5=new q7;R5.fog=new kJ(new X0().setRGB(0.1,0.09,0.21,CJ),0.0042);var XU=new J7(z5);R5.environment=XU.fromScene(new UQ,0.04).texture;R5.environmentIntensity=0.18;var n8=new H5(55,innerWidth/innerHeight,0.1,3000);n8.position.set(0,30,70);var KU=new $5(1,1,{type:F6,samples:O5?0:4}),t6=new KQ(z5,KU);t6.addPass(new qQ(R5,n8));var U4=new o6(new $0(innerWidth,innerHeight),0.85,0.55,0.95);t6.addPass(U4);var V4=new N7({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});t6.addPass(V4);t6.addPass(new HQ);function PQ(){let J=Math.min(devicePixelRatio,O5?1.25:2);z5.setPixelRatio(J),z5.setSize(innerWidth,innerHeight),t6.setPixelRatio(J),t6.setSize(innerWidth,innerHeight),n8.aspect=innerWidth/innerHeight,n8.fov=innerWidth<innerHeight?68:55,n8.updateProjectionMatrix()}addEventListener("resize",PQ);PQ();var Y5=Z4(),s8,BQ,r8,W5,F0={pos:new A(2,0,12),vel:new A,vy:0,grounded:!0,facing:Math.PI,stepDist:0,airJumps:0,flip:0},G8={yaw:0.15,pitch:0.3,dist:e6?11:9.5,target:new A},k5,k7=[],qU={라온:"santa",봉구리:"rudolph",라비나:"snowqueen",시쟁이:"ginger",마중배:"poop",열매:"berry"},nJ=["라온","봉구리","라비나","시쟁이","마중배","열매"];async function HU(){P7(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}P7(0.15),await zQ(),s8=sW(R5,{lowQuality:O5}),P7(0.55),await zQ(),BQ=iW(O5?4000:12000),R5.add(BQ.points),r8=tW(R5,Y5),W5=W4({scene:R5,camera:n8,world:s8,player:F0,cam:G8,effects:r8,audio:Y5,setFacing:(W)=>{F0.facing=W},npcs:k7,fx:{shake:(W)=>{G8.shake=Math.max(G8.shake||0,W)},flash(W,Y){let X=y8("flash");X.style.transition="none",X.style.background=W,X.style.opacity=String(Y),requestAnimationFrame(()=>requestAnimationFrame(()=>{X.style.transition="opacity 0.45s ease-out",X.style.opacity="0"}))}}});let J=A8.get("wishes",[]);r8.restoreLanterns(Math.min(40,14+J.length));let Z=A8.get("look",{outfit:0,skin:0});k5=uJ(A6[Z.outfit]||A6[0],W6[Z.skin]||W6[0]),R5.add(k5);let Q=Q6(77);for(let W=0;W<nJ.length;W++){let Y=qU[nJ[W]],X=Y?aW(Y,W6[0]):uJ(A6[W%A6.length],W6[W%W6.length]),K=Q()*Math.PI*2,H=9+Q()*12;X.position.set(Math.cos(K)*H,0,Math.sin(K)*H);let U=O7(`${Y?"✨ ":""}요정 ${nJ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});U.position.y=2.75,X.add(U),R5.add(X),k7.push({name:nJ[W],elf:X,tag:U,target:X.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}P7(0.7),await zQ();try{await z5.compileAsync(R5,n8)}catch{}P7(1);let $=y8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",z5.setAnimationLoop(BU)}var t8=new Set,T5={x:0,y:0,id:null},v6=!1,r6=0,G4=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(G4(J)||!v6)return;if(w6()){if(J.code==="Escape")d8();return}if(J.code==="Escape"&&W5.active){W5.quit();return}if(J.metaKey)return;if(t8.add(J.code),J.code==="Space")J.preventDefault(),E4();if(J.code==="KeyE"||J.code==="Enter")O4();if(J.code==="KeyM")B4();if(J.code==="KeyT")z4();if(J.code==="KeyR")M4();if(J.code==="KeyF")W5.tap();if(/^Digit[1-7]$/.test(J.code))W5.cast(Number(J.code.slice(-1))-1)});addEventListener("keyup",(J)=>{if(t8.delete(J.code),J.key==="Meta")t8.clear()});var AQ=()=>t8.clear();addEventListener("blur",AQ);document.addEventListener("visibilitychange",()=>{if(document.hidden)AQ()});addEventListener("contextmenu",(J)=>{if(AQ(),!G4(J))J.preventDefault()});var M5=null;j6.addEventListener("pointerdown",(J)=>{if(M5)return;if(J.pointerType==="mouse"&&J.button!==0&&J.button!==2)return;M5={id:J.pointerId,x:J.clientX,y:J.clientY,sx:J.clientX,sy:J.clientY,t:performance.now()},j6.setPointerCapture(J.pointerId)});j6.addEventListener("pointermove",(J)=>{if(!M5||M5.id!==J.pointerId)return;let Z=e6?0.008:0.005;G8.yaw-=(J.clientX-M5.x)*Z,G8.pitch=Y7.clamp(G8.pitch+(J.clientY-M5.y)*Z,0.05,1.25),M5.x=J.clientX,M5.y=J.clientY});var IQ=(J)=>{if(M5?.id!==J.pointerId)return;if(J.type==="pointerup"&&J.button===0&&Math.hypot(J.clientX-M5.sx,J.clientY-M5.sy)<8&&performance.now()-M5.t<450)W5?.tap(J.clientX,J.clientY);M5=null};j6.addEventListener("pointerup",IQ);j6.addEventListener("pointercancel",IQ);j6.addEventListener("lostpointercapture",IQ);j6.addEventListener("wheel",(J)=>{G8.dist=Y7.clamp(G8.dist+J.deltaY*0.01,4,24)},{passive:!0});var S9=y8("joystick"),F4=y8("joyKnob");function D4(J){let Z=S9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;F4.style.transform=`translate(${Q}px, ${$}px)`,T5.x=Q/W,T5.y=$/W}S9.addEventListener("pointerdown",(J)=>{T5.id=J.pointerId,S9.setPointerCapture(J.pointerId),D4(J)});S9.addEventListener("pointermove",(J)=>{if(T5.id===J.pointerId)D4(J)});var N4=(J)=>{if(T5.id!==J.pointerId)return;T5.id=null,T5.x=T5.y=0,F4.style.transform=""};S9.addEventListener("pointerup",N4);S9.addEventListener("pointercancel",N4);var kQ=!1;y8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),kQ=!0,E4()});for(let J of["pointerup","pointercancel","pointerleave"])y8("jumpBtn").addEventListener(J,()=>kQ=!1);function E4(){if(D8?.fly)return;let J=D8?D8.jump:7.2;if(F0.grounded){F0.vy=J,F0.grounded=!1,F0.airJumps=1,Y5.jump();return}if(F0.airJumps>0)F0.airJumps--,F0.vy=J*0.95,F0.flip=1,r8.sparkle(F0.pos.clone().setY(F0.pos.y+0.6),new X0(1.8,2.2,3.2),50),r8.portal(F0.pos.clone().setY(F0.pos.y+0.3)),Y5.blip("great")}var A7=null,sJ=y8("actionBtn");sJ.addEventListener("click",O4);function UU(J){if(J===A7)return;if(A7=J,!J){sJ.hidden=!0;return}sJ.replaceChildren(...e6?[]:[N0("kbd",{text:"E"})],J.label),sJ.hidden=!1}var iJ=0,VU=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function O4(){if(!A7||w6())return;switch(Y5.chime(),A7.id){case"card":return GU();case"letter":return FU();case"wish":return DU();case"mirror":return R4();case"tree":{let J=s8.cycleTree();return c8(`\uD83C\uDF84 트리 불빛: ${VU[J]}`)}case"fireworks":{if(iJ>0)return c8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return iJ=8,r8.fireworksShow(new A(0,0,0)),c8("\uD83C\uDF86 하늘을 올려다보세요!")}case"gifts":case"snowball":case"duel":case"boss":return W5.intro(A7.id);case"sleigh":{if(s8.ringBell(),r8.callSleigh())c8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else c8("산타가 이미 하늘을 날고 있어요!");return}}}function T9(J,Z){return N0("label",{class:"field"},N0("span",{text:J}),Z)}function GU(){let J="night",Z=N0("input",{maxlength:cJ.to,placeholder:"예) 엄마, 지민이"}),Q=N0("input",{maxlength:cJ.from,placeholder:"보내는 사람"}),$=N0("textarea",{rows:5,maxlength:cJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=N0("div",{class:"designs"});C7.forEach((U)=>{let q=N0("button",{type:"button",class:`${U.css}${U.id===J?" sel":""}`,text:U.name,style:"position:relative;overflow:hidden"});q.addEventListener("click",()=>{J=U.id,W.querySelectorAll("button").forEach((G)=>G.classList.toggle("sel",G===q))}),W.append(q)});let Y=N0("div"),X=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),K=N0("button",{class:"btn-ghost",type:"button",text:"미리보기"});K.addEventListener("click",()=>{let U=X();if(!U.msg)return c8("카드에 쓸 말을 적어 주세요");d8(),dJ(U)});let H=N0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});H.addEventListener("click",async()=>{let U=X();if(!U.msg)return c8("카드에 쓸 말을 적어 주세요");let q=$4(U),G=N0("button",{class:"btn-primary",type:"button",text:"링크 복사"});G.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(q),c8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{c8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let V=navigator.share?N0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;V?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:q}).catch(()=>{})),Y.replaceChildren(N0("div",{class:"share-box",text:q}),N0("div",{class:"row end"},V,G));let D=s8.hotspots.find((O)=>O.id==="card").pos;r8.sendLetter(D.clone().setY(2),D.clone().setY(40).multiplyScalar(1.2)),Y5.magic()}),V5(N0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),N0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),N0("div",{class:"row"},T9("받는 사람",Z),T9("보내는 사람",Q)),T9("메시지",$),N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,N0("div",{class:"row end"},K,H),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var K4=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function FU(){let J=N0("input",{maxlength:20,placeholder:"이름"}),Z=N0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=N0("div"),$=N0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return c8("편지 내용을 적어 주세요");$.disabled=!0;let W=s8.hotspots.find((Y)=>Y.id==="letter").pos;r8.sendLetter(W.clone().setY(1.6),s8.moonDir.clone().multiplyScalar(160).setY(70)),Y5.magic(),A8.set("letters",A8.get("letters",0)+1),Q.replaceChildren(N0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",X=K4[Math.floor(Math.random()*K4.length)](Y);Q.replaceChildren(N0("div",{class:"reply"},N0("b",{text:"\uD83C\uDF85 산타의 답장"}),N0("br"),X)),Y5.chime()},3800)}),V5(N0("h2",{text:"✉️ 산타에게 편지"}),N0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),T9("이름",J),T9("편지",Z),N0("div",{class:"row end"},$),Q)}function DU(){let J=A8.get("wishes",[]),Z=N0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=N0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((X)=>N0("li",{text:`\uD83C\uDFEE ${X}`})));$();let W=N0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let X=Z.value.trim();if(!X)return c8("소원을 적어 주세요");J.push(X),A8.set("wishes",J.slice(-30)),Z.value="",$();let K=s8.hotspots.find((H)=>H.id==="wish").pos;r8.launchLantern(K),Y5.magic(),c8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(X)=>{if(X.key==="Enter")Y()}),V5(N0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),N0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),T9("나의 소원",Z),N0("div",{class:"row end"},W),J.length?N0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function R4(){let J=A8.get("look",{outfit:0,skin:0}),Z=()=>{oW(k5,A6[J.outfit],W6[J.skin]),A8.set("look",J)},Q=N0("div",{class:"swatches"});A6.forEach((W,Y)=>{let X=N0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)X.classList.add("sel");X.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),Q.append(X)});let $=N0("div",{class:"swatches"});W6.forEach((W,Y)=>{let X=N0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)X.classList.add("sel");X.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((K)=>K.classList.toggle("sel",K===X)),Z()}),$.append(X)}),V5(N0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),N0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,N0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}var D8=null;function _Q(J){if(D8)R5.remove(D8.group),r8.sparkle(F0.pos.clone().setY(F0.pos.y+1),new X0(2,2,2.4),40),D8=null;if(!J)return;D8=Y4(J),R5.add(D8.group),r8.portal(F0.pos.clone()),Y5.chime(),G8.dist=Math.max(G8.dist,11)}function M4(){if(!v6||w6())return;if(W5.active)return c8("미니게임 중에는 탈것을 탈 수 없어요");let J=N0("div",{class:"tp-grid"});for(let[Q,$]of Object.entries(MQ)){let W=N0("button",{type:"button",class:`tp-dest${D8?.id===Q?" sel":""}`},N0("span",{text:$.icon}),N0("div",{},N0("b",{text:$.name}),N0("small",{style:"display:block;color:var(--muted);font-size:12px",text:$.desc})));W.addEventListener("click",()=>{d8(),_Q(Q),c8(`${$.icon} ${$.name}에 탔어요! (R 로 내리기)`,2200)}),J.append(W)}let Z=N0("button",{class:"btn-ghost",type:"button",text:"내리기"});Z.addEventListener("click",()=>{d8(),_Q(null)}),V5(N0("h2",{text:"\uD83E\uDD8C 탈것"}),N0("p",{class:"lead",text:e6?"탈것을 고르세요. 구름은 점프 버튼을 누르고 있으면 날아올라요.":"탈것을 고르세요. Shift 로 더 빨리, 구름은 Space 를 누르고 있으면 날아오르고 Shift 로 내려가요."}),J,D8?N0("div",{class:"row end",style:"margin-top:12px"},Z):null)}var LQ=!1;function NU(){let J=(W,Y)=>{let X=new A(W.x,0,W.z),K=X.length();return K>0.001?X.multiplyScalar(Math.max(0,K-Y)/K):X.set(0,0,8)},Z=(W)=>s8.hotspots.find((Y)=>Y.id===W)?.pos,Q=(W,Y,X,K)=>[W,Y,J(X,K),X.clone()],$=[["\uD83C\uDF84","크리스마스 트리",new A(0,0,9),new A(0,0,0)],Q("\uD83D\uDC8C","카드 우체통",Z("card"),2.6),Q("✉️","산타의 책상",Z("letter"),2.8),Q("\uD83C\uDFEE","소원 우물",Z("wish"),3),Q("\uD83D\uDEF7","썰매 종",Z("sleigh"),2.6),Q("\uD83C\uDF86","불꽃놀이",Z("fireworks"),-2),Q("\uD83E\uDDDD","요정 꾸미기 거울",Z("mirror"),-2),Q("\uD83C\uDF81","선물 받기",Z("gifts"),-2.2),Q("☃️","눈덩이 과녁",Z("snowball"),-2.2),Q("⚔️","눈싸움 결투",Z("duel"),-2.2),Q("\uD83D\uDD2E","마왕의 구슬",Z("boss"),-2.4),Q("\uD83C\uDFA0","회전목마",s8.landmarks.carousel,8),Q("\uD83C\uDFA1","대관람차",s8.landmarks.ferris,16)];for(let W of k7){let Y=W.elf.position;$.push(["✨",`요정 ${W.name}`,new A(Y.x+1.4,0,Y.z+1.4),Y.clone()])}return $}function EU(J,Z){d8(),r8.portal(F0.pos.clone()),Y5.magic(),setTimeout(()=>{F0.pos.copy(J),F0.vel.set(0,0,0),F0.vy=0,wQ(F0.pos,0.45),F0.pos.y=g5(F0.pos.x,F0.pos.z);let Q=Z.x-F0.pos.x,$=Z.z-F0.pos.z;G8.yaw=Math.hypot(Q,$)>0.1?Math.atan2(-Q,-$):Math.atan2(F0.pos.x,F0.pos.z),F0.facing=Math.atan2(-Math.sin(G8.yaw),-Math.cos(G8.yaw)),G8.target.set(F0.pos.x,F0.pos.y+1.5,F0.pos.z),LQ=!0,r8.portal(F0.pos.clone()),Y5.chime()},450)}function z4(){if(!v6||w6())return;if(W5.active)return c8("미니게임 중에는 텔레포트할 수 없어요");let J=N0("div",{class:"tp-grid"});for(let[Z,Q,$,W]of NU()){let Y=N0("button",{type:"button",class:"tp-dest"},N0("span",{text:Z}),Q);Y.addEventListener("click",()=>EU($,W)),J.append(Y)}V5(N0("h2",{text:"\uD83C\uDF00 텔레포트"}),N0("p",{class:"lead",text:"가고 싶은 곳을 고르면 포털을 타고 바로 이동해요. (단축키 T)"}),J)}function OU(){let J=e6?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];V5(N0("h2",{text:"❓ 마을 안내"}),N0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[N0("b",{text:Z}),N0("span",{text:Q})])),N0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function B4(){let J=Y5.toggleMusic();y8("btnMusic").classList.toggle("off",!J),c8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}y8("btnMusic").addEventListener("click",B4);y8("btnElf").addEventListener("click",R4);y8("btnHelp").addEventListener("click",OU);y8("btnTeleport").addEventListener("click",z4);y8("btnMount").addEventListener("click",M4);y8("btnQuality").addEventListener("click",()=>{O5=!O5,A8.set("lowQuality",O5),s8.setShadowQuality(O5),PQ(),U4.strength=O5?0.7:0.85,y8("btnQuality").classList.toggle("off",O5),c8(O5?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});y8("btnQuality").classList.toggle("off",O5);y8("enterBtn").addEventListener("click",()=>{Y5.init(),v6=!0,r6=1,y8("splash").classList.add("fade"),y8("hud").hidden=!1,setTimeout(()=>y8("splash").hidden=!0,1000),setTimeout(()=>c8(e6?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var w5=new A,q4=new A,H4=new A,I7=new D7;function wQ(J,Z){for(let $ of s8.colliders){let W=J.x-$.x,Y=J.z-$.z,X=$.r+Z,K=W*W+Y*Y;if(K<X*X&&K>0.00000001){let H=Math.sqrt(K);J.x=$.x+W/H*X,J.z=$.z+Y/H*X}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function CQ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function RU(J){let Z=0,Q=0;if(v6&&!w6()&&!W5.locksMovement){if(t8.has("KeyW")||t8.has("ArrowUp"))Q+=1;if(t8.has("KeyS")||t8.has("ArrowDown"))Q-=1;if(t8.has("KeyA")||t8.has("ArrowLeft"))Z-=1;if(t8.has("KeyD")||t8.has("ArrowRight"))Z+=1;Z+=T5.x,Q-=T5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;if(q4.set(-Math.sin(G8.yaw),0,-Math.cos(G8.yaw)),H4.set(Math.cos(G8.yaw),0,-Math.sin(G8.yaw)),D8&&W5.active)_Q(null);let W=t8.has("ShiftLeft")||t8.has("ShiftRight")||Math.hypot(T5.x,T5.y)>0.95,Y=D8?W&&!D8.fly?D8.run:D8.speed:W?9:5.2;w5.copy(q4).multiplyScalar(Q).addScaledVector(H4,Z).multiplyScalar(Y);let X=1-Math.exp(-J*(D8?D8.accel:F0.grounded||D8?.fly?12:3));F0.vel.x+=(w5.x-F0.vel.x)*X,F0.vel.z+=(w5.z-F0.vel.z)*X;let K=F0.pos.clone();F0.pos.x+=F0.vel.x*J,F0.pos.z+=F0.vel.z*J;let H=g5(F0.pos.x,F0.pos.z);if(!(D8?.fly&&F0.pos.y-H>5))wQ(F0.pos,D8?0.8:0.45);let U=g5(F0.pos.x,F0.pos.z);if(D8?.fly){let D=(t8.has("Space")||kQ)&&v6&&!w6(),O=t8.has("ShiftLeft")||t8.has("ShiftRight"),R=D?6.5:O?-7:-1.8;F0.vy+=(R-F0.vy)*(1-Math.exp(-J*4)),F0.pos.y=Math.min(45,F0.pos.y+F0.vy*J),F0.grounded=F0.pos.y<=U+0.01}else F0.vy-=22*J,F0.pos.y+=F0.vy*J;if(F0.pos.y<=U){if(!F0.grounded&&F0.vy<-4)Y5.step();F0.pos.y=U,F0.vy=0,F0.grounded=!0,F0.airJumps=0}let q=Math.hypot(F0.vel.x,F0.vel.z);if(q>0.3)F0.facing=CQ(F0.facing,Math.atan2(F0.vel.x,F0.vel.z),1-Math.exp(-J*12));if(k5.position.copy(F0.pos),k5.rotation.y=F0.facing,F0.flip>0&&!D8)F0.flip=Math.max(0,F0.flip-J*2.4),k5.rotation.x=(1-F0.flip)*Math.PI*2,k5.position.y+=Math.sin((1-F0.flip)*Math.PI)*0.5;else if(k5.rotation.x=0,F0.grounded)F0.flip=0;if(D8){k5.position.y+=D8.seat+(D8.fly?Math.sin(I7.elapsedTime*2)*0.05:0),I6(k5,J,0,!1);let D=k5.userData;if(D.legs[0].rotation.x=D.legs[1].rotation.x=-1.35,D.arms[0].rotation.x=D.arms[1].rotation.x=-0.7,D.body.position.y=0,D8.group.position.copy(F0.pos),D8.fly)D8.group.position.y+=Math.sin(I7.elapsedTime*2)*0.05;if(D8.group.rotation.y=F0.facing,D8.group.rotation.z=D8.id==="sled"?Y7.clamp((F0.vel.x*Math.cos(F0.facing)-F0.vel.z*Math.sin(F0.facing))*-0.03,-0.25,0.25):0,D8.animate(I7.elapsedTime,q),D8.id==="sled"&&q>4&&F0.grounded&&Math.random()<0.6)r8.sparkle(F0.pos.clone().addScaledVector(new A(Math.sin(F0.facing),0,Math.cos(F0.facing)),-1).setY(F0.pos.y+0.2),new X0(1.1,1.15,1.3),3);if(D8.fly&&q>1&&Math.random()<0.5)r8.sparkle(F0.pos.clone().setY(F0.pos.y+0.2),new X0(2.4,2.1,1.2),1)}else I6(k5,J,Math.min(1,q/5.2),!F0.grounded);if(F0.grounded&&D8?.id!=="sled"){if(F0.stepDist+=K.distanceTo(F0.pos),F0.stepDist>(D8?2.2:W?1.6:1.1))F0.stepDist=0,Y5.step()}let G=null,V=1/0;for(let D of s8.hotspots){let O=Math.hypot(F0.pos.x-D.pos.x,F0.pos.z-D.pos.z),R=D.ring?O-D.ring+2:O;if(O<D.radius&&R<V)G=D,V=R}UU(v6&&!W5.active?G:null)}function MU(J,Z){for(let Q of k7){let $=Q.elf,W=$.position.distanceTo(n8.position);if(Q.tag.material.opacity=Y7.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,Q.dueling)continue;if($.position.distanceTo(F0.pos)<3.5){$.rotation.y=CQ($.rotation.y,Math.atan2(F0.pos.x-$.position.x,F0.pos.z-$.position.z),1-Math.exp(-J*6)),I6($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,I6($,J,0),Q.wait<=0){let K=Math.random()*Math.PI*2,H=s8.panic?23+Math.random()*4:8+Math.random()*14;Q.target.set(Math.cos(K)*H,0,Math.sin(K)*H)}continue}w5.subVectors(Q.target,$.position).setY(0);let X=w5.length();if(X<0.4){Q.wait=2+Math.random()*5;continue}w5.multiplyScalar((s8.panic?4.2:Q.speed)/X),$.position.addScaledVector(w5,J),wQ($.position,0.4),$.rotation.y=CQ($.rotation.y,Math.atan2(w5.x,w5.z),1-Math.exp(-J*8)),I6($,J,Q.speed/5.2)}}var _4=new A(26,34,62),S6=new A;function zU(J){G8.target.lerp(w5.set(F0.pos.x,F0.pos.y+1.5+(G8.lookUp||0),F0.pos.z),1-Math.exp(-J*6));let Z=Math.cos(G8.pitch);S6.set(G8.target.x+Math.sin(G8.yaw)*Z*G8.dist,G8.target.y+Math.sin(G8.pitch)*G8.dist,G8.target.z+Math.cos(G8.yaw)*Z*G8.dist);let Q=g5(S6.x,S6.z)+0.6;if(S6.y<Q)S6.y=Q;if(r6>0){r6=Math.max(0,r6-J/3.2);let $=r6*r6*(3-2*r6);n8.position.lerpVectors(S6,_4,$),n8.lookAt(w5.lerpVectors(G8.target,new A(0,8,0),$));return}if(LQ)n8.position.copy(S6),LQ=!1;if(n8.position.lerp(S6,1-Math.exp(-J*10)),G8.shake>0)n8.position.add(w5.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(G8.shake*0.6)),G8.shake=Math.max(0,G8.shake-J*2.2);n8.lookAt(G8.target)}function BU(){let J=Math.min(0.05,I7.getDelta()),Z=I7.elapsedTime;if(iJ>0)iJ-=J;if(RU(J),MU(J,Z),v6)zU(J);else{let Q=Z*0.05;n8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),n8.lookAt(0,7,0),_4.copy(n8.position)}if(s8.update(Z,J,n8),!w6())W5.update(J,Z);for(let Q of s8.hotspots)Q.sprite.visible=!W5.active;r8.update(J,Z),BQ.update(Z,n8.position,z5.getPixelRatio()),V4.uniforms.uTime.value=Z%100,t6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:F0,cam:G8,npcs:k7,get minigames(){return W5},debugTargets:()=>W5.debugTargets(),get effects(){return r8},get world(){return s8}};HU().catch((J)=>{console.error(J),y8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
