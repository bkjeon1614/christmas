(()=>{var H$=2;var u7=1,W5=2,q$=0;var y5=2;var G$=1,U$=2,V$=3,m7=4;var F$=6,E$=7;var D$=1000;var e5=1016;var N$="srgb",O$="srgb-linear";var R$="srgb";var tJ=35048;class R6{addEventListener(J,Z){if(this._listeners===void 0)this._listeners={};let Q=this._listeners;if(Q[J]===void 0)Q[J]=[];if(Q[J].indexOf(Z)===-1)Q[J].push(Z)}hasEventListener(J,Z){if(this._listeners===void 0)return!1;let Q=this._listeners;return Q[J]!==void 0&&Q[J].indexOf(Z)!==-1}removeEventListener(J,Z){if(this._listeners===void 0)return;let $=this._listeners[J];if($!==void 0){let W=$.indexOf(Z);if(W!==-1)$.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Q=this._listeners[J.type];if(Q!==void 0){J.target=this;let $=Q.slice(0);for(let W=0,Y=$.length;W<Y;W++)$[W].call(this,J);J.target=null}}}var y8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eZ=1234567,P9=Math.PI/180,v9=180/Math.PI;function B5(){let J=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(y8[J&255]+y8[J>>8&255]+y8[J>>16&255]+y8[J>>24&255]+"-"+y8[Z&255]+y8[Z>>8&255]+"-"+y8[Z>>16&15|64]+y8[Z>>24&255]+"-"+y8[Q&63|128]+y8[Q>>8&255]+"-"+y8[Q>>16&255]+y8[Q>>24&255]+y8[$&255]+y8[$>>8&255]+y8[$>>16&255]+y8[$>>24&255]).toLowerCase()}function v8(J,Z,Q){return Math.max(Z,Math.min(Q,J))}function eJ(J,Z){return(J%Z+Z)%Z}function aW(J,Z,Q,$,W){return $+(J-Z)*(W-$)/(Q-Z)}function rW(J,Z,Q){if(J!==Z)return(Q-J)/(Z-J);else return 0}function A9(J,Z,Q){return(1-Q)*J+Q*Z}function tW(J,Z,Q,$){return A9(J,Z,1-Math.exp(-Q*$))}function eW(J,Z=1){return Z-Math.abs(eJ(J,Z*2)-Z)}function J4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*(3-2*J)}function Z4(J,Z,Q){if(J<=Z)return 0;if(J>=Q)return 1;return J=(J-Z)/(Q-Z),J*J*J*(J*(J*6-15)+10)}function Q4(J,Z){return J+Math.floor(Math.random()*(Z-J+1))}function $4(J,Z){return J+Math.random()*(Z-J)}function W4(J){return J*(0.5-Math.random())}function Y4(J){if(J!==void 0)eZ=J;let Z=eZ+=1831565813;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296}function K4(J){return J*P9}function X4(J){return J*v9}function H4(J){return(J&J-1)===0&&J!==0}function q4(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function G4(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function U4(J,Z,Q,$,W){let{cos:Y,sin:K}=Math,X=Y(Q/2),H=K(Q/2),q=Y((Z+$)/2),G=K((Z+$)/2),V=Y((Z-$)/2),U=K((Z-$)/2),F=Y(($-Z)/2),N=K(($-Z)/2);switch(W){case"XYX":J.set(X*G,H*V,H*U,X*q);break;case"YZY":J.set(H*U,X*G,H*V,X*q);break;case"ZXZ":J.set(H*V,H*U,X*G,X*q);break;case"XZX":J.set(X*G,H*N,H*F,X*q);break;case"YXY":J.set(H*F,X*G,H*N,X*q);break;case"ZYZ":J.set(H*N,H*F,X*G,X*q);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function V5(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function H8(J,Z){switch(Z.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var l7={DEG2RAD:P9,RAD2DEG:v9,generateUUID:B5,clamp:v8,euclideanModulo:eJ,mapLinear:aW,inverseLerp:rW,lerp:A9,damp:tW,pingpong:eW,smoothstep:J4,smootherstep:Z4,randInt:Q4,randFloat:$4,randFloatSpread:W4,seededRandom:Y4,degToRad:K4,radToDeg:X4,isPowerOfTwo:H4,ceilPowerOfTwo:q4,floorPowerOfTwo:G4,setQuaternionFromProperEuler:U4,normalize:H8,denormalize:V5};class o{constructor(J=0,Z=0){o.prototype.isVector2=!0,this.x=J,this.y=Z}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Z){return this.x=J,this.y=Z,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Z=this.x,Q=this.y,$=J.elements;return this.x=$[0]*Z+$[3]*Q+$[6],this.y=$[1]*Z+$[4]*Q+$[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(v8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y;return Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this}rotateAround(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=this.x-J.x,Y=this.y-J.y;return this.x=W*Q-Y*$+J.x,this.y=W*$+Y*Q+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class s0{constructor(J,Z,Q,$,W,Y,K,X,H){if(s0.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H)}set(J,Z,Q,$,W,Y,K,X,H){let q=this.elements;return q[0]=J,q[1]=$,q[2]=K,q[3]=Z,q[4]=W,q[5]=X,q[6]=Q,q[7]=Y,q[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],this}extractBasis(J,Z,Q){return J.setFromMatrix3Column(this,0),Z.setFromMatrix3Column(this,1),Q.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Z=J.elements;return this.set(Z[0],Z[4],Z[8],Z[1],Z[5],Z[9],Z[2],Z[6],Z[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[3],X=Q[6],H=Q[1],q=Q[4],G=Q[7],V=Q[2],U=Q[5],F=Q[8],N=$[0],R=$[3],D=$[6],E=$[1],M=$[4],O=$[7],L=$[2],A=$[5],k=$[8];return W[0]=Y*N+K*E+X*L,W[3]=Y*R+K*M+X*A,W[6]=Y*D+K*O+X*k,W[1]=H*N+q*E+G*L,W[4]=H*R+q*M+G*A,W[7]=H*D+q*O+G*k,W[2]=V*N+U*E+F*L,W[5]=V*R+U*M+F*A,W[8]=V*D+U*O+F*k,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[3]*=J,Z[6]*=J,Z[1]*=J,Z[4]*=J,Z[7]*=J,Z[2]*=J,Z[5]*=J,Z[8]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8];return Z*Y*q-Z*K*H-Q*W*q+Q*K*X+$*W*H-$*Y*X}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=q*Y-K*H,V=K*X-q*W,U=H*W-Y*X,F=Z*G+Q*V+$*U;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let N=1/F;return J[0]=G*N,J[1]=($*H-q*Q)*N,J[2]=(K*Q-$*Y)*N,J[3]=V*N,J[4]=(q*Z-$*X)*N,J[5]=($*W-K*Z)*N,J[6]=U*N,J[7]=(Q*X-H*Z)*N,J[8]=(Y*Z-Q*W)*N,this}transpose(){let J,Z=this.elements;return J=Z[1],Z[1]=Z[3],Z[3]=J,J=Z[2],Z[2]=Z[6],Z[6]=J,J=Z[5],Z[5]=Z[7],Z[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Z=this.elements;return J[0]=Z[0],J[1]=Z[3],J[2]=Z[6],J[3]=Z[1],J[4]=Z[4],J[5]=Z[7],J[6]=Z[2],J[7]=Z[5],J[8]=Z[8],this}setUvTransform(J,Z,Q,$,W,Y,K){let X=Math.cos(W),H=Math.sin(W);return this.set(Q*X,Q*H,-Q*(X*Y+H*K)+Y+J,-$*H,$*X,-$*(-H*Y+X*K)+K+Z,0,0,1),this}scale(J,Z){return this.premultiply(EJ.makeScale(J,Z)),this}rotate(J){return this.premultiply(EJ.makeRotation(-J)),this}translate(J,Z){return this.premultiply(EJ.makeTranslation(J,Z)),this}makeTranslation(J,Z){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Z,0,0,1);return this}makeRotation(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,Q,Z,0,0,0,1),this}makeScale(J,Z){return this.set(J,0,0,0,Z,0,0,0,1),this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<9;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<9;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var EJ=new s0;function M$(J){for(let Z=J.length-1;Z>=0;--Z)if(J[Z]>=65535)return!0;return!1}function x7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function V4(){let J=x7("canvas");return J.style.display="block",J}var JQ={};function C9(J){if(J in JQ)return;JQ[J]=!0,console.warn(J)}function F4(J,Z,Q){return new Promise(function($,W){function Y(){switch(J.clientWaitSync(Z,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(Y,Q);break;default:$()}}setTimeout(Y,Q)})}function E4(J){let Z=J.elements;Z[2]=0.5*Z[2]+0.5*Z[3],Z[6]=0.5*Z[6]+0.5*Z[7],Z[10]=0.5*Z[10]+0.5*Z[11],Z[14]=0.5*Z[14]+0.5*Z[15]}function D4(J){let Z=J.elements;if(Z[11]===-1)Z[10]=-Z[10]-1,Z[14]=-Z[14];else Z[10]=-Z[10],Z[14]=-Z[14]+1}var J8={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(J,Z,Q){if(this.enabled===!1||Z===Q||!Z||!Q)return J;if(this.spaces[Z].transfer==="srgb")J.r=f5(J.r),J.g=f5(J.g),J.b=f5(J.b);if(this.spaces[Z].primaries!==this.spaces[Q].primaries)J.applyMatrix3(this.spaces[Z].toXYZ),J.applyMatrix3(this.spaces[Q].fromXYZ);if(this.spaces[Q].transfer==="srgb")J.r=o6(J.r),J.g=o6(J.g),J.b=o6(J.b);return J},fromWorkingColorSpace:function(J,Z){return this.convert(J,this.workingColorSpace,Z)},toWorkingColorSpace:function(J,Z){return this.convert(J,Z,this.workingColorSpace)},getPrimaries:function(J){return this.spaces[J].primaries},getTransfer:function(J){if(J==="")return"linear";return this.spaces[J].transfer},getLuminanceCoefficients:function(J,Z=this.workingColorSpace){return J.fromArray(this.spaces[Z].luminanceCoefficients)},define:function(J){Object.assign(this.spaces,J)},_getMatrix:function(J,Z,Q){return J.copy(this.spaces[Z].toXYZ).multiply(this.spaces[Q].fromXYZ)},_getDrawingBufferColorSpace:function(J){return this.spaces[J].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(J=this.workingColorSpace){return this.spaces[J].workingColorSpaceConfig.unpackColorSpace}};function f5(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function o6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var ZQ=[0.64,0.33,0.3,0.6,0.15,0.06],QQ=[0.2126,0.7152,0.0722],$Q=[0.3127,0.329],WQ=new s0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),YQ=new s0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);J8.define({["srgb-linear"]:{primaries:ZQ,whitePoint:$Q,transfer:"linear",toXYZ:WQ,fromXYZ:YQ,luminanceCoefficients:QQ,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:ZQ,whitePoint:$Q,transfer:"srgb",toXYZ:WQ,fromXYZ:YQ,luminanceCoefficients:QQ,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}});var I6;class z${static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(I6===void 0)I6=x7("canvas");I6.width=J.width,I6.height=J.height;let Q=I6.getContext("2d");if(J instanceof ImageData)Q.putImageData(J,0,0);else Q.drawImage(J,0,0,J.width,J.height);Z=I6}if(Z.width>2048||Z.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),Z.toDataURL("image/jpeg",0.6);else return Z.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Z=x7("canvas");Z.width=J.width,Z.height=J.height;let Q=Z.getContext("2d");Q.drawImage(J,0,0,J.width,J.height);let $=Q.getImageData(0,0,J.width,J.height),W=$.data;for(let Y=0;Y<W.length;Y++)W[Y]=f5(W[Y]/255)*255;return Q.putImageData($,0,0),Z}else if(J.data){let Z=J.data.slice(0);for(let Q=0;Q<Z.length;Q++)if(Z instanceof Uint8Array||Z instanceof Uint8ClampedArray)Z[Q]=Math.floor(f5(Z[Q]/255)*255);else Z[Q]=f5(Z[Q]);return{data:Z,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var N4=0;class JZ{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N4++}),this.uuid=B5(),this.data=J,this.dataReady=!0,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Q={uuid:this.uuid,url:""},$=this.data;if($!==null){let W;if(Array.isArray($)){W=[];for(let Y=0,K=$.length;Y<K;Y++)if($[Y].isDataTexture)W.push(DJ($[Y].image));else W.push(DJ($[Y]))}else W=DJ($);Q.url=W}if(!Z)J.images[this.uuid]=Q;return Q}}function DJ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return z$.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var O4=0;class h8 extends R6{constructor(J=h8.DEFAULT_IMAGE,Z=h8.DEFAULT_MAPPING,Q=1001,$=1001,W=1006,Y=1008,K=1023,X=1009,H=h8.DEFAULT_ANISOTROPY,q=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:O4++}),this.uuid=B5(),this.name="",this.source=new JZ(J),this.mipmaps=[],this.mapping=Z,this.channel=0,this.wrapS=Q,this.wrapT=$,this.magFilter=W,this.minFilter=Y,this.anisotropy=H,this.format=K,this.internalFormat=null,this.type=X,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new s0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=q,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let Z=J===void 0||typeof J==="string";if(!Z&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Q={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(!Z)J.textures[this.uuid]=Q;return Q}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}h8.DEFAULT_IMAGE=null;h8.DEFAULT_MAPPING=300;h8.DEFAULT_ANISOTROPY=1;class G8{constructor(J=0,Z=0,Q=0,$=1){G8.prototype.isVector4=!0,this.x=J,this.y=Z,this.z=Q,this.w=$}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Z,Q,$){return this.x=J,this.y=Z,this.z=Q,this.w=$,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;case 3:this.w=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this.w=J.w+Z.w,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this.w+=J.w*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this.w=J.w-Z.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=this.w,Y=J.elements;return this.x=Y[0]*Z+Y[4]*Q+Y[8]*$+Y[12]*W,this.y=Y[1]*Z+Y[5]*Q+Y[9]*$+Y[13]*W,this.z=Y[2]*Z+Y[6]*Q+Y[10]*$+Y[14]*W,this.w=Y[3]*Z+Y[7]*Q+Y[11]*$+Y[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Z=Math.sqrt(1-J.w*J.w);if(Z<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Z,this.y=J.y/Z,this.z=J.z/Z;return this}setAxisAngleFromRotationMatrix(J){let Z,Q,$,W,Y=0.01,K=0.1,X=J.elements,H=X[0],q=X[4],G=X[8],V=X[1],U=X[5],F=X[9],N=X[2],R=X[6],D=X[10];if(Math.abs(q-V)<0.01&&Math.abs(G-N)<0.01&&Math.abs(F-R)<0.01){if(Math.abs(q+V)<0.1&&Math.abs(G+N)<0.1&&Math.abs(F+R)<0.1&&Math.abs(H+U+D-3)<0.1)return this.set(1,0,0,0),this;Z=Math.PI;let M=(H+1)/2,O=(U+1)/2,L=(D+1)/2,A=(q+V)/4,k=(G+N)/4,B=(F+R)/4;if(M>O&&M>L)if(M<0.01)Q=0,$=0.707106781,W=0.707106781;else Q=Math.sqrt(M),$=A/Q,W=k/Q;else if(O>L)if(O<0.01)Q=0.707106781,$=0,W=0.707106781;else $=Math.sqrt(O),Q=A/$,W=B/$;else if(L<0.01)Q=0.707106781,$=0.707106781,W=0;else W=Math.sqrt(L),Q=k/W,$=B/W;return this.set(Q,$,W,Z),this}let E=Math.sqrt((R-F)*(R-F)+(G-N)*(G-N)+(V-q)*(V-q));if(Math.abs(E)<0.001)E=1;return this.x=(R-F)/E,this.y=(G-N)/E,this.z=(V-q)/E,this.w=Math.acos((H+U+D-1)/2),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this.w=Z[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this.w=Math.max(J.w,Math.min(Z.w,this.w)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this.w=Math.max(J,Math.min(Z,this.w)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this.w+=(J.w-this.w)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this.w=J.w+(Z.w-J.w)*Q,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this.w=J[Z+3],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J[Z+3]=this.w,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this.w=J.getW(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class B$ extends R6{constructor(J=1,Z=1,Q={}){super();this.isRenderTarget=!0,this.width=J,this.height=Z,this.depth=1,this.scissor=new G8(0,0,J,Z),this.scissorTest=!1,this.viewport=new G8(0,0,J,Z);let $={width:J,height:Z,depth:1};Q=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},Q);let W=new h8($,Q.mapping,Q.wrapS,Q.wrapT,Q.magFilter,Q.minFilter,Q.format,Q.type,Q.anisotropy,Q.colorSpace);W.flipY=!1,W.generateMipmaps=Q.generateMipmaps,W.internalFormat=Q.internalFormat,this.textures=[];let Y=Q.count;for(let K=0;K<Y;K++)this.textures[K]=W.clone(),this.textures[K].isRenderTargetTexture=!0;this.depthBuffer=Q.depthBuffer,this.stencilBuffer=Q.stencilBuffer,this.resolveDepthBuffer=Q.resolveDepthBuffer,this.resolveStencilBuffer=Q.resolveStencilBuffer,this.depthTexture=Q.depthTexture,this.samples=Q.samples}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}setSize(J,Z,Q=1){if(this.width!==J||this.height!==Z||this.depth!==Q){this.width=J,this.height=Z,this.depth=Q;for(let $=0,W=this.textures.length;$<W;$++)this.textures[$].image.width=J,this.textures[$].image.height=Z,this.textures[$].image.depth=Q;this.dispose()}this.viewport.set(0,0,J,Z),this.scissor.set(0,0,J,Z)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,$=J.textures.length;Q<$;Q++)this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0;let Z=Object.assign({},J.texture.image);if(this.texture.source=new JZ(Z),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class b8 extends B${constructor(J=1,Z=1,Q={}){super(J,Z,Q);this.isWebGLRenderTarget=!0}}class ZZ extends h8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class _$ extends h8{constructor(J=null,Z=1,Q=1,$=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Z,height:Q,depth:$},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class M6{constructor(J=0,Z=0,Q=0,$=1){this.isQuaternion=!0,this._x=J,this._y=Z,this._z=Q,this._w=$}static slerpFlat(J,Z,Q,$,W,Y,K){let X=Q[$+0],H=Q[$+1],q=Q[$+2],G=Q[$+3],V=W[Y+0],U=W[Y+1],F=W[Y+2],N=W[Y+3];if(K===0){J[Z+0]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G;return}if(K===1){J[Z+0]=V,J[Z+1]=U,J[Z+2]=F,J[Z+3]=N;return}if(G!==N||X!==V||H!==U||q!==F){let R=1-K,D=X*V+H*U+q*F+G*N,E=D>=0?1:-1,M=1-D*D;if(M>Number.EPSILON){let L=Math.sqrt(M),A=Math.atan2(L,D*E);R=Math.sin(R*A)/L,K=Math.sin(K*A)/L}let O=K*E;if(X=X*R+V*O,H=H*R+U*O,q=q*R+F*O,G=G*R+N*O,R===1-K){let L=1/Math.sqrt(X*X+H*H+q*q+G*G);X*=L,H*=L,q*=L,G*=L}}J[Z]=X,J[Z+1]=H,J[Z+2]=q,J[Z+3]=G}static multiplyQuaternionsFlat(J,Z,Q,$,W,Y){let K=Q[$],X=Q[$+1],H=Q[$+2],q=Q[$+3],G=W[Y],V=W[Y+1],U=W[Y+2],F=W[Y+3];return J[Z]=K*F+q*G+X*U-H*V,J[Z+1]=X*F+q*V+H*G-K*U,J[Z+2]=H*F+q*U+K*V-X*G,J[Z+3]=q*F-K*G-X*V-H*U,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Z,Q,$){return this._x=J,this._y=Z,this._z=Q,this._w=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Z=!0){let{_x:Q,_y:$,_z:W,_order:Y}=J,K=Math.cos,X=Math.sin,H=K(Q/2),q=K($/2),G=K(W/2),V=X(Q/2),U=X($/2),F=X(W/2);switch(Y){case"XYZ":this._x=V*q*G+H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G-V*U*F;break;case"YXZ":this._x=V*q*G+H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G+V*U*F;break;case"ZXY":this._x=V*q*G-H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G-V*U*F;break;case"ZYX":this._x=V*q*G-H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G+V*U*F;break;case"YZX":this._x=V*q*G+H*U*F,this._y=H*U*G+V*q*F,this._z=H*q*F-V*U*G,this._w=H*q*G-V*U*F;break;case"XZY":this._x=V*q*G-H*U*F,this._y=H*U*G-V*q*F,this._z=H*q*F+V*U*G,this._w=H*q*G+V*U*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Y)}if(Z===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Z){let Q=Z/2,$=Math.sin(Q);return this._x=J.x*$,this._y=J.y*$,this._z=J.z*$,this._w=Math.cos(Q),this._onChangeCallback(),this}setFromRotationMatrix(J){let Z=J.elements,Q=Z[0],$=Z[4],W=Z[8],Y=Z[1],K=Z[5],X=Z[9],H=Z[2],q=Z[6],G=Z[10],V=Q+K+G;if(V>0){let U=0.5/Math.sqrt(V+1);this._w=0.25/U,this._x=(q-X)*U,this._y=(W-H)*U,this._z=(Y-$)*U}else if(Q>K&&Q>G){let U=2*Math.sqrt(1+Q-K-G);this._w=(q-X)/U,this._x=0.25*U,this._y=($+Y)/U,this._z=(W+H)/U}else if(K>G){let U=2*Math.sqrt(1+K-Q-G);this._w=(W-H)/U,this._x=($+Y)/U,this._y=0.25*U,this._z=(X+q)/U}else{let U=2*Math.sqrt(1+G-Q-K);this._w=(Y-$)/U,this._x=(W+H)/U,this._y=(X+q)/U,this._z=0.25*U}return this._onChangeCallback(),this}setFromUnitVectors(J,Z){let Q=J.dot(Z)+1;if(Q<Number.EPSILON)if(Q=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Q;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Q;else this._x=J.y*Z.z-J.z*Z.y,this._y=J.z*Z.x-J.x*Z.z,this._z=J.x*Z.y-J.y*Z.x,this._w=Q;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(v8(this.dot(J),-1,1)))}rotateTowards(J,Z){let Q=this.angleTo(J);if(Q===0)return this;let $=Math.min(1,Z/Q);return this.slerp(J,$),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Z){let{_x:Q,_y:$,_z:W,_w:Y}=J,K=Z._x,X=Z._y,H=Z._z,q=Z._w;return this._x=Q*q+Y*K+$*H-W*X,this._y=$*q+Y*X+W*K-Q*H,this._z=W*q+Y*H+Q*X-$*K,this._w=Y*q-Q*K-$*X-W*H,this._onChangeCallback(),this}slerp(J,Z){if(Z===0)return this;if(Z===1)return this.copy(J);let Q=this._x,$=this._y,W=this._z,Y=this._w,K=Y*J._w+Q*J._x+$*J._y+W*J._z;if(K<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,K=-K;else this.copy(J);if(K>=1)return this._w=Y,this._x=Q,this._y=$,this._z=W,this;let X=1-K*K;if(X<=Number.EPSILON){let U=1-Z;return this._w=U*Y+Z*this._w,this._x=U*Q+Z*this._x,this._y=U*$+Z*this._y,this._z=U*W+Z*this._z,this.normalize(),this}let H=Math.sqrt(X),q=Math.atan2(H,K),G=Math.sin((1-Z)*q)/H,V=Math.sin(Z*q)/H;return this._w=Y*G+this._w*V,this._x=Q*G+this._x*V,this._y=$*G+this._y*V,this._z=W*G+this._z*V,this._onChangeCallback(),this}slerpQuaternions(J,Z,Q){return this.copy(J).slerp(Z,Q)}random(){let J=2*Math.PI*Math.random(),Z=2*Math.PI*Math.random(),Q=Math.random(),$=Math.sqrt(1-Q),W=Math.sqrt(Q);return this.set($*Math.sin(J),$*Math.cos(J),W*Math.sin(Z),W*Math.cos(Z))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Z=0){return this._x=J[Z],this._y=J[Z+1],this._z=J[Z+2],this._w=J[Z+3],this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._w,J}fromBufferAttribute(J,Z){return this._x=J.getX(Z),this._y=J.getY(Z),this._z=J.getZ(Z),this._w=J.getW(Z),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(J=0,Z=0,Q=0){w.prototype.isVector3=!0,this.x=J,this.y=Z,this.z=Q}set(J,Z,Q){if(Q===void 0)Q=this.z;return this.x=J,this.y=Z,this.z=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Z){switch(J){case 0:this.x=Z;break;case 1:this.y=Z;break;case 2:this.z=Z;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Z){return this.x=J.x+Z.x,this.y=J.y+Z.y,this.z=J.z+Z.z,this}addScaledVector(J,Z){return this.x+=J.x*Z,this.y+=J.y*Z,this.z+=J.z*Z,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Z){return this.x=J.x-Z.x,this.y=J.y-Z.y,this.z=J.z-Z.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Z){return this.x=J.x*Z.x,this.y=J.y*Z.y,this.z=J.z*Z.z,this}applyEuler(J){return this.applyQuaternion(KQ.setFromEuler(J))}applyAxisAngle(J,Z){return this.applyQuaternion(KQ.setFromAxisAngle(J,Z))}applyMatrix3(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[3]*Q+W[6]*$,this.y=W[1]*Z+W[4]*Q+W[7]*$,this.z=W[2]*Z+W[5]*Q+W[8]*$,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements,Y=1/(W[3]*Z+W[7]*Q+W[11]*$+W[15]);return this.x=(W[0]*Z+W[4]*Q+W[8]*$+W[12])*Y,this.y=(W[1]*Z+W[5]*Q+W[9]*$+W[13])*Y,this.z=(W[2]*Z+W[6]*Q+W[10]*$+W[14])*Y,this}applyQuaternion(J){let Z=this.x,Q=this.y,$=this.z,W=J.x,Y=J.y,K=J.z,X=J.w,H=2*(Y*$-K*Q),q=2*(K*Z-W*$),G=2*(W*Q-Y*Z);return this.x=Z+X*H+Y*G-K*q,this.y=Q+X*q+K*H-W*G,this.z=$+X*G+W*q-Y*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Z=this.x,Q=this.y,$=this.z,W=J.elements;return this.x=W[0]*Z+W[4]*Q+W[8]*$,this.y=W[1]*Z+W[5]*Q+W[9]*$,this.z=W[2]*Z+W[6]*Q+W[10]*$,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Z){return this.x=Math.max(J.x,Math.min(Z.x,this.x)),this.y=Math.max(J.y,Math.min(Z.y,this.y)),this.z=Math.max(J.z,Math.min(Z.z,this.z)),this}clampScalar(J,Z){return this.x=Math.max(J,Math.min(Z,this.x)),this.y=Math.max(J,Math.min(Z,this.y)),this.z=Math.max(J,Math.min(Z,this.z)),this}clampLength(J,Z){let Q=this.length();return this.divideScalar(Q||1).multiplyScalar(Math.max(J,Math.min(Z,Q)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Z){return this.x+=(J.x-this.x)*Z,this.y+=(J.y-this.y)*Z,this.z+=(J.z-this.z)*Z,this}lerpVectors(J,Z,Q){return this.x=J.x+(Z.x-J.x)*Q,this.y=J.y+(Z.y-J.y)*Q,this.z=J.z+(Z.z-J.z)*Q,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Z){let{x:Q,y:$,z:W}=J,Y=Z.x,K=Z.y,X=Z.z;return this.x=$*X-W*K,this.y=W*Y-Q*X,this.z=Q*K-$*Y,this}projectOnVector(J){let Z=J.lengthSq();if(Z===0)return this.set(0,0,0);let Q=J.dot(this)/Z;return this.copy(J).multiplyScalar(Q)}projectOnPlane(J){return NJ.copy(this).projectOnVector(J),this.sub(NJ)}reflect(J){return this.sub(NJ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Z=Math.sqrt(this.lengthSq()*J.lengthSq());if(Z===0)return Math.PI/2;let Q=this.dot(J)/Z;return Math.acos(v8(Q,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Z=this.x-J.x,Q=this.y-J.y,$=this.z-J.z;return Z*Z+Q*Q+$*$}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Z,Q){let $=Math.sin(Z)*J;return this.x=$*Math.sin(Q),this.y=Math.cos(Z)*J,this.z=$*Math.cos(Q),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Z,Q){return this.x=J*Math.sin(Z),this.y=Q,this.z=J*Math.cos(Z),this}setFromMatrixPosition(J){let Z=J.elements;return this.x=Z[12],this.y=Z[13],this.z=Z[14],this}setFromMatrixScale(J){let Z=this.setFromMatrixColumn(J,0).length(),Q=this.setFromMatrixColumn(J,1).length(),$=this.setFromMatrixColumn(J,2).length();return this.x=Z,this.y=Q,this.z=$,this}setFromMatrixColumn(J,Z){return this.fromArray(J.elements,Z*4)}setFromMatrix3Column(J,Z){return this.fromArray(J.elements,Z*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Z=0){return this.x=J[Z],this.y=J[Z+1],this.z=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.x,J[Z+1]=this.y,J[Z+2]=this.z,J}fromBufferAttribute(J,Z){return this.x=J.getX(Z),this.y=J.getY(Z),this.z=J.getZ(Z),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Z=Math.random()*2-1,Q=Math.sqrt(1-Z*Z);return this.x=Q*Math.cos(J),this.y=Z,this.z=Q*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var NJ=new w,KQ=new M6;class J6{constructor(J=new w(1/0,1/0,1/0),Z=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Z}set(J,Z){return this.min.copy(J),this.max.copy(Z),this}setFromArray(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z+=3)this.expandByPoint(q5.fromArray(J,Z));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Z=0,Q=J.count;Z<Q;Z++)this.expandByPoint(q5.fromBufferAttribute(J,Z));return this}setFromPoints(J){this.makeEmpty();for(let Z=0,Q=J.length;Z<Q;Z++)this.expandByPoint(J[Z]);return this}setFromCenterAndSize(J,Z){let Q=q5.copy(Z).multiplyScalar(0.5);return this.min.copy(J).sub(Q),this.max.copy(J).add(Q),this}setFromObject(J,Z=!1){return this.makeEmpty(),this.expandByObject(J,Z)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Z=!1){J.updateWorldMatrix(!1,!1);let Q=J.geometry;if(Q!==void 0){let W=Q.getAttribute("position");if(Z===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let Y=0,K=W.count;Y<K;Y++){if(J.isMesh===!0)J.getVertexPosition(Y,q5);else q5.fromBufferAttribute(W,Y);q5.applyMatrix4(J.matrixWorld),this.expandByPoint(q5)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();$7.copy(J.boundingBox)}else{if(Q.boundingBox===null)Q.computeBoundingBox();$7.copy(Q.boundingBox)}$7.applyMatrix4(J.matrixWorld),this.union($7)}}let $=J.children;for(let W=0,Y=$.length;W<Y;W++)this.expandByObject($[W],Z);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Z){return Z.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,q5),q5.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Z,Q;if(J.normal.x>0)Z=J.normal.x*this.min.x,Q=J.normal.x*this.max.x;else Z=J.normal.x*this.max.x,Q=J.normal.x*this.min.x;if(J.normal.y>0)Z+=J.normal.y*this.min.y,Q+=J.normal.y*this.max.y;else Z+=J.normal.y*this.max.y,Q+=J.normal.y*this.min.y;if(J.normal.z>0)Z+=J.normal.z*this.min.z,Q+=J.normal.z*this.max.z;else Z+=J.normal.z*this.max.z,Q+=J.normal.z*this.min.z;return Z<=-J.constant&&Q>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(F9),W7.subVectors(this.max,F9),T6.subVectors(J.a,F9),S6.subVectors(J.b,F9),v6.subVectors(J.c,F9),n5.subVectors(S6,T6),s5.subVectors(v6,S6),q6.subVectors(T6,v6);let Z=[0,-n5.z,n5.y,0,-s5.z,s5.y,0,-q6.z,q6.y,n5.z,0,-n5.x,s5.z,0,-s5.x,q6.z,0,-q6.x,-n5.y,n5.x,0,-s5.y,s5.x,0,-q6.y,q6.x,0];if(!OJ(Z,T6,S6,v6,W7))return!1;if(Z=[1,0,0,0,1,0,0,0,1],!OJ(Z,T6,S6,v6,W7))return!1;return Y7.crossVectors(n5,s5),Z=[Y7.x,Y7.y,Y7.z],OJ(Z,T6,S6,v6,W7)}clampPoint(J,Z){return Z.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,q5).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(q5).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return I5[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),I5[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),I5[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),I5[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),I5[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),I5[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),I5[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),I5[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(I5),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var I5=[new w,new w,new w,new w,new w,new w,new w,new w],q5=new w,$7=new J6,T6=new w,S6=new w,v6=new w,n5=new w,s5=new w,q6=new w,F9=new w,W7=new w,Y7=new w,G6=new w;function OJ(J,Z,Q,$,W){for(let Y=0,K=J.length-3;Y<=K;Y+=3){G6.fromArray(J,Y);let X=W.x*Math.abs(G6.x)+W.y*Math.abs(G6.y)+W.z*Math.abs(G6.z),H=Z.dot(G6),q=Q.dot(G6),G=$.dot(G6);if(Math.max(-Math.max(H,q,G),Math.min(H,q,G))>X)return!1}return!0}var R4=new J6,E9=new w,RJ=new w;class Z6{constructor(J=new w,Z=-1){this.isSphere=!0,this.center=J,this.radius=Z}set(J,Z){return this.center.copy(J),this.radius=Z,this}setFromPoints(J,Z){let Q=this.center;if(Z!==void 0)Q.copy(Z);else R4.setFromPoints(J).getCenter(Q);let $=0;for(let W=0,Y=J.length;W<Y;W++)$=Math.max($,Q.distanceToSquared(J[W]));return this.radius=Math.sqrt($),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Z=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Z*Z}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Z){let Q=this.center.distanceToSquared(J);if(Z.copy(J),Q>this.radius*this.radius)Z.sub(this.center).normalize(),Z.multiplyScalar(this.radius).add(this.center);return Z}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;E9.subVectors(J,this.center);let Z=E9.lengthSq();if(Z>this.radius*this.radius){let Q=Math.sqrt(Z),$=(Q-this.radius)*0.5;this.center.addScaledVector(E9,$/Q),this.radius+=$}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else RJ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(E9.copy(J.center).add(RJ)),this.expandByPoint(E9.copy(J.center).sub(RJ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var T5=new w,MJ=new w,K7=new w,i5=new w,zJ=new w,X7=new w,BJ=new w;class d7{constructor(J=new w,Z=new w(0,0,-1)){this.origin=J,this.direction=Z}set(J,Z){return this.origin.copy(J),this.direction.copy(Z),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Z){return Z.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,T5)),this}closestPointToPoint(J,Z){Z.subVectors(J,this.origin);let Q=Z.dot(this.direction);if(Q<0)return Z.copy(this.origin);return Z.copy(this.origin).addScaledVector(this.direction,Q)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Z=T5.subVectors(J,this.origin).dot(this.direction);if(Z<0)return this.origin.distanceToSquared(J);return T5.copy(this.origin).addScaledVector(this.direction,Z),T5.distanceToSquared(J)}distanceSqToSegment(J,Z,Q,$){MJ.copy(J).add(Z).multiplyScalar(0.5),K7.copy(Z).sub(J).normalize(),i5.copy(this.origin).sub(MJ);let W=J.distanceTo(Z)*0.5,Y=-this.direction.dot(K7),K=i5.dot(this.direction),X=-i5.dot(K7),H=i5.lengthSq(),q=Math.abs(1-Y*Y),G,V,U,F;if(q>0)if(G=Y*X-K,V=Y*K-X,F=W*q,G>=0)if(V>=-F)if(V<=F){let N=1/q;G*=N,V*=N,U=G*(G+Y*V+2*K)+V*(Y*G+V+2*X)+H}else V=W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else V=-W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;else if(V<=-F)G=Math.max(0,-(-Y*W+K)),V=G>0?-W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else if(V<=F)G=0,V=Math.min(Math.max(-W,-X),W),U=V*(V+2*X)+H;else G=Math.max(0,-(Y*W+K)),V=G>0?W:Math.min(Math.max(-W,-X),W),U=-G*G+V*(V+2*X)+H;else V=Y>0?-W:W,G=Math.max(0,-(Y*V+K)),U=-G*G+V*(V+2*X)+H;if(Q)Q.copy(this.origin).addScaledVector(this.direction,G);if($)$.copy(MJ).addScaledVector(K7,V);return U}intersectSphere(J,Z){T5.subVectors(J.center,this.origin);let Q=T5.dot(this.direction),$=T5.dot(T5)-Q*Q,W=J.radius*J.radius;if($>W)return null;let Y=Math.sqrt(W-$),K=Q-Y,X=Q+Y;if(X<0)return null;if(K<0)return this.at(X,Z);return this.at(K,Z)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Z=J.normal.dot(this.direction);if(Z===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Q=-(this.origin.dot(J.normal)+J.constant)/Z;return Q>=0?Q:null}intersectPlane(J,Z){let Q=this.distanceToPlane(J);if(Q===null)return null;return this.at(Q,Z)}intersectsPlane(J){let Z=J.distanceToPoint(this.origin);if(Z===0)return!0;if(J.normal.dot(this.direction)*Z<0)return!0;return!1}intersectBox(J,Z){let Q,$,W,Y,K,X,H=1/this.direction.x,q=1/this.direction.y,G=1/this.direction.z,V=this.origin;if(H>=0)Q=(J.min.x-V.x)*H,$=(J.max.x-V.x)*H;else Q=(J.max.x-V.x)*H,$=(J.min.x-V.x)*H;if(q>=0)W=(J.min.y-V.y)*q,Y=(J.max.y-V.y)*q;else W=(J.max.y-V.y)*q,Y=(J.min.y-V.y)*q;if(Q>Y||W>$)return null;if(W>Q||isNaN(Q))Q=W;if(Y<$||isNaN($))$=Y;if(G>=0)K=(J.min.z-V.z)*G,X=(J.max.z-V.z)*G;else K=(J.max.z-V.z)*G,X=(J.min.z-V.z)*G;if(Q>X||K>$)return null;if(K>Q||Q!==Q)Q=K;if(X<$||$!==$)$=X;if($<0)return null;return this.at(Q>=0?Q:$,Z)}intersectsBox(J){return this.intersectBox(J,T5)!==null}intersectTriangle(J,Z,Q,$,W){zJ.subVectors(Z,J),X7.subVectors(Q,J),BJ.crossVectors(zJ,X7);let Y=this.direction.dot(BJ),K;if(Y>0){if($)return null;K=1}else if(Y<0)K=-1,Y=-Y;else return null;i5.subVectors(this.origin,J);let X=K*this.direction.dot(X7.crossVectors(i5,X7));if(X<0)return null;let H=K*this.direction.dot(zJ.cross(i5));if(H<0)return null;if(X+H>Y)return null;let q=-K*i5.dot(BJ);if(q<0)return null;return this.at(q/Y,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class X8{constructor(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R){if(X8.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R)}set(J,Z,Q,$,W,Y,K,X,H,q,G,V,U,F,N,R){let D=this.elements;return D[0]=J,D[4]=Z,D[8]=Q,D[12]=$,D[1]=W,D[5]=Y,D[9]=K,D[13]=X,D[2]=H,D[6]=q,D[10]=G,D[14]=V,D[3]=U,D[7]=F,D[11]=N,D[15]=R,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new X8().fromArray(this.elements)}copy(J){let Z=this.elements,Q=J.elements;return Z[0]=Q[0],Z[1]=Q[1],Z[2]=Q[2],Z[3]=Q[3],Z[4]=Q[4],Z[5]=Q[5],Z[6]=Q[6],Z[7]=Q[7],Z[8]=Q[8],Z[9]=Q[9],Z[10]=Q[10],Z[11]=Q[11],Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],Z[15]=Q[15],this}copyPosition(J){let Z=this.elements,Q=J.elements;return Z[12]=Q[12],Z[13]=Q[13],Z[14]=Q[14],this}setFromMatrix3(J){let Z=J.elements;return this.set(Z[0],Z[3],Z[6],0,Z[1],Z[4],Z[7],0,Z[2],Z[5],Z[8],0,0,0,0,1),this}extractBasis(J,Z,Q){return J.setFromMatrixColumn(this,0),Z.setFromMatrixColumn(this,1),Q.setFromMatrixColumn(this,2),this}makeBasis(J,Z,Q){return this.set(J.x,Z.x,Q.x,0,J.y,Z.y,Q.y,0,J.z,Z.z,Q.z,0,0,0,0,1),this}extractRotation(J){let Z=this.elements,Q=J.elements,$=1/j6.setFromMatrixColumn(J,0).length(),W=1/j6.setFromMatrixColumn(J,1).length(),Y=1/j6.setFromMatrixColumn(J,2).length();return Z[0]=Q[0]*$,Z[1]=Q[1]*$,Z[2]=Q[2]*$,Z[3]=0,Z[4]=Q[4]*W,Z[5]=Q[5]*W,Z[6]=Q[6]*W,Z[7]=0,Z[8]=Q[8]*Y,Z[9]=Q[9]*Y,Z[10]=Q[10]*Y,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromEuler(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z,Y=Math.cos(Q),K=Math.sin(Q),X=Math.cos($),H=Math.sin($),q=Math.cos(W),G=Math.sin(W);if(J.order==="XYZ"){let V=Y*q,U=Y*G,F=K*q,N=K*G;Z[0]=X*q,Z[4]=-X*G,Z[8]=H,Z[1]=U+F*H,Z[5]=V-N*H,Z[9]=-K*X,Z[2]=N-V*H,Z[6]=F+U*H,Z[10]=Y*X}else if(J.order==="YXZ"){let V=X*q,U=X*G,F=H*q,N=H*G;Z[0]=V+N*K,Z[4]=F*K-U,Z[8]=Y*H,Z[1]=Y*G,Z[5]=Y*q,Z[9]=-K,Z[2]=U*K-F,Z[6]=N+V*K,Z[10]=Y*X}else if(J.order==="ZXY"){let V=X*q,U=X*G,F=H*q,N=H*G;Z[0]=V-N*K,Z[4]=-Y*G,Z[8]=F+U*K,Z[1]=U+F*K,Z[5]=Y*q,Z[9]=N-V*K,Z[2]=-Y*H,Z[6]=K,Z[10]=Y*X}else if(J.order==="ZYX"){let V=Y*q,U=Y*G,F=K*q,N=K*G;Z[0]=X*q,Z[4]=F*H-U,Z[8]=V*H+N,Z[1]=X*G,Z[5]=N*H+V,Z[9]=U*H-F,Z[2]=-H,Z[6]=K*X,Z[10]=Y*X}else if(J.order==="YZX"){let V=Y*X,U=Y*H,F=K*X,N=K*H;Z[0]=X*q,Z[4]=N-V*G,Z[8]=F*G+U,Z[1]=G,Z[5]=Y*q,Z[9]=-K*q,Z[2]=-H*q,Z[6]=U*G+F,Z[10]=V-N*G}else if(J.order==="XZY"){let V=Y*X,U=Y*H,F=K*X,N=K*H;Z[0]=X*q,Z[4]=-G,Z[8]=H*q,Z[1]=V*G+N,Z[5]=Y*q,Z[9]=U*G-F,Z[2]=F*G-U,Z[6]=K*q,Z[10]=N*G+V}return Z[3]=0,Z[7]=0,Z[11]=0,Z[12]=0,Z[13]=0,Z[14]=0,Z[15]=1,this}makeRotationFromQuaternion(J){return this.compose(M4,J,z4)}lookAt(J,Z,Q){let $=this.elements;if(o8.subVectors(J,Z),o8.lengthSq()===0)o8.z=1;if(o8.normalize(),o5.crossVectors(Q,o8),o5.lengthSq()===0){if(Math.abs(Q.z)===1)o8.x+=0.0001;else o8.z+=0.0001;o8.normalize(),o5.crossVectors(Q,o8)}return o5.normalize(),H7.crossVectors(o8,o5),$[0]=o5.x,$[4]=H7.x,$[8]=o8.x,$[1]=o5.y,$[5]=H7.y,$[9]=o8.y,$[2]=o5.z,$[6]=H7.z,$[10]=o8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Z){let Q=J.elements,$=Z.elements,W=this.elements,Y=Q[0],K=Q[4],X=Q[8],H=Q[12],q=Q[1],G=Q[5],V=Q[9],U=Q[13],F=Q[2],N=Q[6],R=Q[10],D=Q[14],E=Q[3],M=Q[7],O=Q[11],L=Q[15],A=$[0],k=$[4],B=$[8],S=$[12],z=$[1],_=$[5],v=$[9],x=$[13],h=$[2],p=$[6],n=$[10],m=$[14],r=$[3],l=$[7],E0=$[11],D0=$[15];return W[0]=Y*A+K*z+X*h+H*r,W[4]=Y*k+K*_+X*p+H*l,W[8]=Y*B+K*v+X*n+H*E0,W[12]=Y*S+K*x+X*m+H*D0,W[1]=q*A+G*z+V*h+U*r,W[5]=q*k+G*_+V*p+U*l,W[9]=q*B+G*v+V*n+U*E0,W[13]=q*S+G*x+V*m+U*D0,W[2]=F*A+N*z+R*h+D*r,W[6]=F*k+N*_+R*p+D*l,W[10]=F*B+N*v+R*n+D*E0,W[14]=F*S+N*x+R*m+D*D0,W[3]=E*A+M*z+O*h+L*r,W[7]=E*k+M*_+O*p+L*l,W[11]=E*B+M*v+O*n+L*E0,W[15]=E*S+M*x+O*m+L*D0,this}multiplyScalar(J){let Z=this.elements;return Z[0]*=J,Z[4]*=J,Z[8]*=J,Z[12]*=J,Z[1]*=J,Z[5]*=J,Z[9]*=J,Z[13]*=J,Z[2]*=J,Z[6]*=J,Z[10]*=J,Z[14]*=J,Z[3]*=J,Z[7]*=J,Z[11]*=J,Z[15]*=J,this}determinant(){let J=this.elements,Z=J[0],Q=J[4],$=J[8],W=J[12],Y=J[1],K=J[5],X=J[9],H=J[13],q=J[2],G=J[6],V=J[10],U=J[14],F=J[3],N=J[7],R=J[11],D=J[15];return F*(+W*X*G-$*H*G-W*K*V+Q*H*V+$*K*U-Q*X*U)+N*(+Z*X*U-Z*H*V+W*Y*V-$*Y*U+$*H*q-W*X*q)+R*(+Z*H*G-Z*K*U-W*Y*G+Q*Y*U+W*K*q-Q*H*q)+D*(-$*K*q-Z*X*G+Z*K*V+$*Y*G-Q*Y*V+Q*X*q)}transpose(){let J=this.elements,Z;return Z=J[1],J[1]=J[4],J[4]=Z,Z=J[2],J[2]=J[8],J[8]=Z,Z=J[6],J[6]=J[9],J[9]=Z,Z=J[3],J[3]=J[12],J[12]=Z,Z=J[7],J[7]=J[13],J[13]=Z,Z=J[11],J[11]=J[14],J[14]=Z,this}setPosition(J,Z,Q){let $=this.elements;if(J.isVector3)$[12]=J.x,$[13]=J.y,$[14]=J.z;else $[12]=J,$[13]=Z,$[14]=Q;return this}invert(){let J=this.elements,Z=J[0],Q=J[1],$=J[2],W=J[3],Y=J[4],K=J[5],X=J[6],H=J[7],q=J[8],G=J[9],V=J[10],U=J[11],F=J[12],N=J[13],R=J[14],D=J[15],E=G*R*H-N*V*H+N*X*U-K*R*U-G*X*D+K*V*D,M=F*V*H-q*R*H-F*X*U+Y*R*U+q*X*D-Y*V*D,O=q*N*H-F*G*H+F*K*U-Y*N*U-q*K*D+Y*G*D,L=F*G*X-q*N*X-F*K*V+Y*N*V+q*K*R-Y*G*R,A=Z*E+Q*M+$*O+W*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return J[0]=E*k,J[1]=(N*V*W-G*R*W-N*$*U+Q*R*U+G*$*D-Q*V*D)*k,J[2]=(K*R*W-N*X*W+N*$*H-Q*R*H-K*$*D+Q*X*D)*k,J[3]=(G*X*W-K*V*W-G*$*H+Q*V*H+K*$*U-Q*X*U)*k,J[4]=M*k,J[5]=(q*R*W-F*V*W+F*$*U-Z*R*U-q*$*D+Z*V*D)*k,J[6]=(F*X*W-Y*R*W-F*$*H+Z*R*H+Y*$*D-Z*X*D)*k,J[7]=(Y*V*W-q*X*W+q*$*H-Z*V*H-Y*$*U+Z*X*U)*k,J[8]=O*k,J[9]=(F*G*W-q*N*W-F*Q*U+Z*N*U+q*Q*D-Z*G*D)*k,J[10]=(Y*N*W-F*K*W+F*Q*H-Z*N*H-Y*Q*D+Z*K*D)*k,J[11]=(q*K*W-Y*G*W-q*Q*H+Z*G*H+Y*Q*U-Z*K*U)*k,J[12]=L*k,J[13]=(q*N*$-F*G*$+F*Q*V-Z*N*V-q*Q*R+Z*G*R)*k,J[14]=(F*K*$-Y*N*$-F*Q*X+Z*N*X+Y*Q*R-Z*K*R)*k,J[15]=(Y*G*$-q*K*$+q*Q*X-Z*G*X-Y*Q*V+Z*K*V)*k,this}scale(J){let Z=this.elements,Q=J.x,$=J.y,W=J.z;return Z[0]*=Q,Z[4]*=$,Z[8]*=W,Z[1]*=Q,Z[5]*=$,Z[9]*=W,Z[2]*=Q,Z[6]*=$,Z[10]*=W,Z[3]*=Q,Z[7]*=$,Z[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Z=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Q=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],$=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Z,Q,$))}makeTranslation(J,Z,Q){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Z,0,0,1,Q,0,0,0,1);return this}makeRotationX(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(1,0,0,0,0,Z,-Q,0,0,Q,Z,0,0,0,0,1),this}makeRotationY(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,0,Q,0,0,1,0,0,-Q,0,Z,0,0,0,0,1),this}makeRotationZ(J){let Z=Math.cos(J),Q=Math.sin(J);return this.set(Z,-Q,0,0,Q,Z,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Z){let Q=Math.cos(Z),$=Math.sin(Z),W=1-Q,Y=J.x,K=J.y,X=J.z,H=W*Y,q=W*K;return this.set(H*Y+Q,H*K-$*X,H*X+$*K,0,H*K+$*X,q*K+Q,q*X-$*Y,0,H*X-$*K,q*X+$*Y,W*X*X+Q,0,0,0,0,1),this}makeScale(J,Z,Q){return this.set(J,0,0,0,0,Z,0,0,0,0,Q,0,0,0,0,1),this}makeShear(J,Z,Q,$,W,Y){return this.set(1,Q,W,0,J,1,Y,0,Z,$,1,0,0,0,0,1),this}compose(J,Z,Q){let $=this.elements,W=Z._x,Y=Z._y,K=Z._z,X=Z._w,H=W+W,q=Y+Y,G=K+K,V=W*H,U=W*q,F=W*G,N=Y*q,R=Y*G,D=K*G,E=X*H,M=X*q,O=X*G,L=Q.x,A=Q.y,k=Q.z;return $[0]=(1-(N+D))*L,$[1]=(U+O)*L,$[2]=(F-M)*L,$[3]=0,$[4]=(U-O)*A,$[5]=(1-(V+D))*A,$[6]=(R+E)*A,$[7]=0,$[8]=(F+M)*k,$[9]=(R-E)*k,$[10]=(1-(V+N))*k,$[11]=0,$[12]=J.x,$[13]=J.y,$[14]=J.z,$[15]=1,this}decompose(J,Z,Q){let $=this.elements,W=j6.set($[0],$[1],$[2]).length(),Y=j6.set($[4],$[5],$[6]).length(),K=j6.set($[8],$[9],$[10]).length();if(this.determinant()<0)W=-W;J.x=$[12],J.y=$[13],J.z=$[14],G5.copy(this);let H=1/W,q=1/Y,G=1/K;return G5.elements[0]*=H,G5.elements[1]*=H,G5.elements[2]*=H,G5.elements[4]*=q,G5.elements[5]*=q,G5.elements[6]*=q,G5.elements[8]*=G,G5.elements[9]*=G,G5.elements[10]*=G,Z.setFromRotationMatrix(G5),Q.x=W,Q.y=Y,Q.z=K,this}makePerspective(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=2*W/(Z-J),q=2*W/(Q-$),G=(Z+J)/(Z-J),V=(Q+$)/(Q-$),U,F;if(K===2000)U=-(Y+W)/(Y-W),F=-2*Y*W/(Y-W);else if(K===2001)U=-Y/(Y-W),F=-Y*W/(Y-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+K);return X[0]=H,X[4]=0,X[8]=G,X[12]=0,X[1]=0,X[5]=q,X[9]=V,X[13]=0,X[2]=0,X[6]=0,X[10]=U,X[14]=F,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Z,Q,$,W,Y,K=2000){let X=this.elements,H=1/(Z-J),q=1/(Q-$),G=1/(Y-W),V=(Z+J)*H,U=(Q+$)*q,F,N;if(K===2000)F=(Y+W)*G,N=-2*G;else if(K===2001)F=W*G,N=-1*G;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+K);return X[0]=2*H,X[4]=0,X[8]=0,X[12]=-V,X[1]=0,X[5]=2*q,X[9]=0,X[13]=-U,X[2]=0,X[6]=0,X[10]=N,X[14]=-F,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Z=this.elements,Q=J.elements;for(let $=0;$<16;$++)if(Z[$]!==Q[$])return!1;return!0}fromArray(J,Z=0){for(let Q=0;Q<16;Q++)this.elements[Q]=J[Q+Z];return this}toArray(J=[],Z=0){let Q=this.elements;return J[Z]=Q[0],J[Z+1]=Q[1],J[Z+2]=Q[2],J[Z+3]=Q[3],J[Z+4]=Q[4],J[Z+5]=Q[5],J[Z+6]=Q[6],J[Z+7]=Q[7],J[Z+8]=Q[8],J[Z+9]=Q[9],J[Z+10]=Q[10],J[Z+11]=Q[11],J[Z+12]=Q[12],J[Z+13]=Q[13],J[Z+14]=Q[14],J[Z+15]=Q[15],J}}var j6=new w,G5=new X8,M4=new w(0,0,0),z4=new w(1,1,1),o5=new w,H7=new w,o8=new w,XQ=new X8,HQ=new M6;class _5{constructor(J=0,Z=0,Q=0,$=_5.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Z,this._z=Q,this._order=$}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Z,Q,$=this._order){return this._x=J,this._y=Z,this._z=Q,this._order=$,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Z=this._order,Q=!0){let $=J.elements,W=$[0],Y=$[4],K=$[8],X=$[1],H=$[5],q=$[9],G=$[2],V=$[6],U=$[10];switch(Z){case"XYZ":if(this._y=Math.asin(v8(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-q,U),this._z=Math.atan2(-Y,W);else this._x=Math.atan2(V,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-v8(q,-1,1)),Math.abs(q)<0.9999999)this._y=Math.atan2(K,U),this._z=Math.atan2(X,H);else this._y=Math.atan2(-G,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(v8(V,-1,1)),Math.abs(V)<0.9999999)this._y=Math.atan2(-G,U),this._z=Math.atan2(-Y,H);else this._y=0,this._z=Math.atan2(X,W);break;case"ZYX":if(this._y=Math.asin(-v8(G,-1,1)),Math.abs(G)<0.9999999)this._x=Math.atan2(V,U),this._z=Math.atan2(X,W);else this._x=0,this._z=Math.atan2(-Y,H);break;case"YZX":if(this._z=Math.asin(v8(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(-q,H),this._y=Math.atan2(-G,W);else this._x=0,this._y=Math.atan2(K,U);break;case"XZY":if(this._z=Math.asin(-v8(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(V,H),this._y=Math.atan2(K,W);else this._x=Math.atan2(-q,U),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Z)}if(this._order=Z,Q===!0)this._onChangeCallback();return this}setFromQuaternion(J,Z,Q){return XQ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(XQ,Z,Q)}setFromVector3(J,Z=this._order){return this.set(J.x,J.y,J.z,Z)}reorder(J){return HQ.setFromEuler(this),this.setFromQuaternion(HQ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Z=0){return J[Z]=this._x,J[Z+1]=this._y,J[Z+2]=this._z,J[Z+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_5.DEFAULT_ORDER="XYZ";class QZ{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var B4=0,qQ=new w,f6=new M6,S5=new X8,q7=new w,D9=new w,_4=new w,L4=new M6,GQ=new w(1,0,0),UQ=new w(0,1,0),VQ=new w(0,0,1),FQ={type:"added"},C4={type:"removed"},y6={type:"childadded",child:null},_J={type:"childremoved",child:null};class N8 extends R6{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:B4++}),this.uuid=B5(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=N8.DEFAULT_UP.clone();let J=new w,Z=new _5,Q=new M6,$=new w(1,1,1);function W(){Q.setFromEuler(Z,!1)}function Y(){Z.setFromQuaternion(Q,void 0,!1)}Z._onChange(W),Q._onChange(Y),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Z},quaternion:{configurable:!0,enumerable:!0,value:Q},scale:{configurable:!0,enumerable:!0,value:$},modelViewMatrix:{value:new X8},normalMatrix:{value:new s0}}),this.matrix=new X8,this.matrixWorld=new X8,this.matrixAutoUpdate=N8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=N8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new QZ,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Z){this.quaternion.setFromAxisAngle(J,Z)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Z){return f6.setFromAxisAngle(J,Z),this.quaternion.multiply(f6),this}rotateOnWorldAxis(J,Z){return f6.setFromAxisAngle(J,Z),this.quaternion.premultiply(f6),this}rotateX(J){return this.rotateOnAxis(GQ,J)}rotateY(J){return this.rotateOnAxis(UQ,J)}rotateZ(J){return this.rotateOnAxis(VQ,J)}translateOnAxis(J,Z){return qQ.copy(J).applyQuaternion(this.quaternion),this.position.add(qQ.multiplyScalar(Z)),this}translateX(J){return this.translateOnAxis(GQ,J)}translateY(J){return this.translateOnAxis(UQ,J)}translateZ(J){return this.translateOnAxis(VQ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(S5.copy(this.matrixWorld).invert())}lookAt(J,Z,Q){if(J.isVector3)q7.copy(J);else q7.set(J,Z,Q);let $=this.parent;if(this.updateWorldMatrix(!0,!1),D9.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)S5.lookAt(D9,q7,this.up);else S5.lookAt(q7,D9,this.up);if(this.quaternion.setFromRotationMatrix(S5),$)S5.extractRotation($.matrixWorld),f6.setFromRotationMatrix(S5),this.quaternion.premultiply(f6.invert())}add(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.add(arguments[Z]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(FQ),y6.child=J,this.dispatchEvent(y6),y6.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.remove(arguments[Q]);return this}let Z=this.children.indexOf(J);if(Z!==-1)J.parent=null,this.children.splice(Z,1),J.dispatchEvent(C4),_J.child=J,this.dispatchEvent(_J),_J.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),S5.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),S5.multiply(J.parent.matrixWorld);return J.applyMatrix4(S5),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(FQ),y6.child=J,this.dispatchEvent(y6),y6.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Z){if(this[J]===Z)return this;for(let Q=0,$=this.children.length;Q<$;Q++){let Y=this.children[Q].getObjectByProperty(J,Z);if(Y!==void 0)return Y}return}getObjectsByProperty(J,Z,Q=[]){if(this[J]===Z)Q.push(this);let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].getObjectsByProperty(J,Z,Q);return Q}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D9,J,_4),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(D9,L4,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Z=this.matrixWorld.elements;return J.set(Z[8],Z[9],Z[10]).normalize()}raycast(){}traverse(J){J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].traverseVisible(J)}traverseAncestors(J){let Z=this.parent;if(Z!==null)J(Z),Z.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Z=this.children;for(let Q=0,$=Z.length;Q<$;Q++)Z[Q].updateMatrixWorld(J)}updateWorldMatrix(J,Z){let Q=this.parent;if(J===!0&&Q!==null)Q.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Z===!0){let $=this.children;for(let W=0,Y=$.length;W<Y;W++)$[W].updateWorldMatrix(!1,!0)}}toJSON(J){let Z=J===void 0||typeof J==="string",Q={};if(Z)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Q.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let $={};if($.uuid=this.uuid,$.type=this.type,this.name!=="")$.name=this.name;if(this.castShadow===!0)$.castShadow=!0;if(this.receiveShadow===!0)$.receiveShadow=!0;if(this.visible===!1)$.visible=!1;if(this.frustumCulled===!1)$.frustumCulled=!1;if(this.renderOrder!==0)$.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)$.userData=this.userData;if($.layers=this.layers.mask,$.matrix=this.matrix.toArray(),$.up=this.up.toArray(),this.matrixAutoUpdate===!1)$.matrixAutoUpdate=!1;if(this.isInstancedMesh){if($.type="InstancedMesh",$.count=this.count,$.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)$.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if($.type="BatchedMesh",$.perObjectFrustumCulled=this.perObjectFrustumCulled,$.sortObjects=this.sortObjects,$.drawRanges=this._drawRanges,$.reservedRanges=this._reservedRanges,$.visibility=this._visibility,$.active=this._active,$.bounds=this._bounds.map((K)=>({boxInitialized:K.boxInitialized,boxMin:K.box.min.toArray(),boxMax:K.box.max.toArray(),sphereInitialized:K.sphereInitialized,sphereRadius:K.sphere.radius,sphereCenter:K.sphere.center.toArray()})),$.maxInstanceCount=this._maxInstanceCount,$.maxVertexCount=this._maxVertexCount,$.maxIndexCount=this._maxIndexCount,$.geometryInitialized=this._geometryInitialized,$.geometryCount=this._geometryCount,$.matricesTexture=this._matricesTexture.toJSON(J),this._colorsTexture!==null)$.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)$.boundingSphere={center:$.boundingSphere.center.toArray(),radius:$.boundingSphere.radius};if(this.boundingBox!==null)$.boundingBox={min:$.boundingBox.min.toArray(),max:$.boundingBox.max.toArray()}}function W(K,X){if(K[X.uuid]===void 0)K[X.uuid]=X.toJSON(J);return X.uuid}if(this.isScene){if(this.background){if(this.background.isColor)$.background=this.background.toJSON();else if(this.background.isTexture)$.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)$.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){$.geometry=W(J.geometries,this.geometry);let K=this.geometry.parameters;if(K!==void 0&&K.shapes!==void 0){let X=K.shapes;if(Array.isArray(X))for(let H=0,q=X.length;H<q;H++){let G=X[H];W(J.shapes,G)}else W(J.shapes,X)}}if(this.isSkinnedMesh){if($.bindMode=this.bindMode,$.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),$.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let K=[];for(let X=0,H=this.material.length;X<H;X++)K.push(W(J.materials,this.material[X]));$.material=K}else $.material=W(J.materials,this.material);if(this.children.length>0){$.children=[];for(let K=0;K<this.children.length;K++)$.children.push(this.children[K].toJSON(J).object)}if(this.animations.length>0){$.animations=[];for(let K=0;K<this.animations.length;K++){let X=this.animations[K];$.animations.push(W(J.animations,X))}}if(Z){let K=Y(J.geometries),X=Y(J.materials),H=Y(J.textures),q=Y(J.images),G=Y(J.shapes),V=Y(J.skeletons),U=Y(J.animations),F=Y(J.nodes);if(K.length>0)Q.geometries=K;if(X.length>0)Q.materials=X;if(H.length>0)Q.textures=H;if(q.length>0)Q.images=q;if(G.length>0)Q.shapes=G;if(V.length>0)Q.skeletons=V;if(U.length>0)Q.animations=U;if(F.length>0)Q.nodes=F}return Q.object=$,Q;function Y(K){let X=[];for(let H in K){let q=K[H];delete q.metadata,X.push(q)}return X}}clone(J){return new this.constructor().copy(this,J)}copy(J,Z=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Z===!0)for(let Q=0;Q<J.children.length;Q++){let $=J.children[Q];this.add($.clone())}return this}}N8.DEFAULT_UP=new w(0,1,0);N8.DEFAULT_MATRIX_AUTO_UPDATE=!0;N8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var U5=new w,v5=new w,LJ=new w,j5=new w,x6=new w,h6=new w,EQ=new w,CJ=new w,kJ=new w,PJ=new w,AJ=new G8,wJ=new G8,IJ=new G8;class $5{constructor(J=new w,Z=new w,Q=new w){this.a=J,this.b=Z,this.c=Q}static getNormal(J,Z,Q,$){$.subVectors(Q,Z),U5.subVectors(J,Z),$.cross(U5);let W=$.lengthSq();if(W>0)return $.multiplyScalar(1/Math.sqrt(W));return $.set(0,0,0)}static getBarycoord(J,Z,Q,$,W){U5.subVectors($,Z),v5.subVectors(Q,Z),LJ.subVectors(J,Z);let Y=U5.dot(U5),K=U5.dot(v5),X=U5.dot(LJ),H=v5.dot(v5),q=v5.dot(LJ),G=Y*H-K*K;if(G===0)return W.set(0,0,0),null;let V=1/G,U=(H*X-K*q)*V,F=(Y*q-K*X)*V;return W.set(1-U-F,F,U)}static containsPoint(J,Z,Q,$){if(this.getBarycoord(J,Z,Q,$,j5)===null)return!1;return j5.x>=0&&j5.y>=0&&j5.x+j5.y<=1}static getInterpolation(J,Z,Q,$,W,Y,K,X){if(this.getBarycoord(J,Z,Q,$,j5)===null){if(X.x=0,X.y=0,"z"in X)X.z=0;if("w"in X)X.w=0;return null}return X.setScalar(0),X.addScaledVector(W,j5.x),X.addScaledVector(Y,j5.y),X.addScaledVector(K,j5.z),X}static getInterpolatedAttribute(J,Z,Q,$,W,Y){return AJ.setScalar(0),wJ.setScalar(0),IJ.setScalar(0),AJ.fromBufferAttribute(J,Z),wJ.fromBufferAttribute(J,Q),IJ.fromBufferAttribute(J,$),Y.setScalar(0),Y.addScaledVector(AJ,W.x),Y.addScaledVector(wJ,W.y),Y.addScaledVector(IJ,W.z),Y}static isFrontFacing(J,Z,Q,$){return U5.subVectors(Q,Z),v5.subVectors(J,Z),U5.cross(v5).dot($)<0?!0:!1}set(J,Z,Q){return this.a.copy(J),this.b.copy(Z),this.c.copy(Q),this}setFromPointsAndIndices(J,Z,Q,$){return this.a.copy(J[Z]),this.b.copy(J[Q]),this.c.copy(J[$]),this}setFromAttributeAndIndices(J,Z,Q,$){return this.a.fromBufferAttribute(J,Z),this.b.fromBufferAttribute(J,Q),this.c.fromBufferAttribute(J,$),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return U5.subVectors(this.c,this.b),v5.subVectors(this.a,this.b),U5.cross(v5).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return $5.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Z){return $5.getBarycoord(J,this.a,this.b,this.c,Z)}getInterpolation(J,Z,Q,$,W){return $5.getInterpolation(J,this.a,this.b,this.c,Z,Q,$,W)}containsPoint(J){return $5.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return $5.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Z){let Q=this.a,$=this.b,W=this.c,Y,K;x6.subVectors($,Q),h6.subVectors(W,Q),CJ.subVectors(J,Q);let X=x6.dot(CJ),H=h6.dot(CJ);if(X<=0&&H<=0)return Z.copy(Q);kJ.subVectors(J,$);let q=x6.dot(kJ),G=h6.dot(kJ);if(q>=0&&G<=q)return Z.copy($);let V=X*G-q*H;if(V<=0&&X>=0&&q<=0)return Y=X/(X-q),Z.copy(Q).addScaledVector(x6,Y);PJ.subVectors(J,W);let U=x6.dot(PJ),F=h6.dot(PJ);if(F>=0&&U<=F)return Z.copy(W);let N=U*H-X*F;if(N<=0&&H>=0&&F<=0)return K=H/(H-F),Z.copy(Q).addScaledVector(h6,K);let R=q*F-U*G;if(R<=0&&G-q>=0&&U-F>=0)return EQ.subVectors(W,$),K=(G-q)/(G-q+(U-F)),Z.copy($).addScaledVector(EQ,K);let D=1/(R+N+V);return Y=N*D,K=V*D,Z.copy(Q).addScaledVector(x6,Y).addScaledVector(h6,K)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var L$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},a5={h:0,s:0,l:0},G7={h:0,s:0,l:0};function TJ(J,Z,Q){if(Q<0)Q+=1;if(Q>1)Q-=1;if(Q<0.16666666666666666)return J+(Z-J)*6*Q;if(Q<0.5)return Z;if(Q<0.6666666666666666)return J+(Z-J)*6*(0.6666666666666666-Q);return J}class P0{constructor(J,Z,Q){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Z,Q)}set(J,Z,Q){if(Z===void 0&&Q===void 0){let $=J;if($&&$.isColor)this.copy($);else if(typeof $==="number")this.setHex($);else if(typeof $==="string")this.setStyle($)}else this.setRGB(J,Z,Q);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Z="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,J8.toWorkingColorSpace(this,Z),this}setRGB(J,Z,Q,$=J8.workingColorSpace){return this.r=J,this.g=Z,this.b=Q,J8.toWorkingColorSpace(this,$),this}setHSL(J,Z,Q,$=J8.workingColorSpace){if(J=eJ(J,1),Z=v8(Z,0,1),Q=v8(Q,0,1),Z===0)this.r=this.g=this.b=Q;else{let W=Q<=0.5?Q*(1+Z):Q+Z-Q*Z,Y=2*Q-W;this.r=TJ(Y,W,J+0.3333333333333333),this.g=TJ(Y,W,J),this.b=TJ(Y,W,J-0.3333333333333333)}return J8.toWorkingColorSpace(this,$),this}setStyle(J,Z="srgb"){function Q(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let $;if($=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,Y=$[1],K=$[2];switch(Y){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Z);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,Z);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(K))return Q(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Z);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if($=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=$[1],Y=W.length;if(Y===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Z);else if(Y===6)return this.setHex(parseInt(W,16),Z);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Z);return this}setColorName(J,Z="srgb"){let Q=L$[J.toLowerCase()];if(Q!==void 0)this.setHex(Q,Z);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=f5(J.r),this.g=f5(J.g),this.b=f5(J.b),this}copyLinearToSRGB(J){return this.r=o6(J.r),this.g=o6(J.g),this.b=o6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return J8.fromWorkingColorSpace(x8.copy(this),J),Math.round(v8(x8.r*255,0,255))*65536+Math.round(v8(x8.g*255,0,255))*256+Math.round(v8(x8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Z=J8.workingColorSpace){J8.fromWorkingColorSpace(x8.copy(this),Z);let{r:Q,g:$,b:W}=x8,Y=Math.max(Q,$,W),K=Math.min(Q,$,W),X,H,q=(K+Y)/2;if(K===Y)X=0,H=0;else{let G=Y-K;switch(H=q<=0.5?G/(Y+K):G/(2-Y-K),Y){case Q:X=($-W)/G+($<W?6:0);break;case $:X=(W-Q)/G+2;break;case W:X=(Q-$)/G+4;break}X/=6}return J.h=X,J.s=H,J.l=q,J}getRGB(J,Z=J8.workingColorSpace){return J8.fromWorkingColorSpace(x8.copy(this),Z),J.r=x8.r,J.g=x8.g,J.b=x8.b,J}getStyle(J="srgb"){J8.fromWorkingColorSpace(x8.copy(this),J);let{r:Z,g:Q,b:$}=x8;if(J!=="srgb")return`color(${J} ${Z.toFixed(3)} ${Q.toFixed(3)} ${$.toFixed(3)})`;return`rgb(${Math.round(Z*255)},${Math.round(Q*255)},${Math.round($*255)})`}offsetHSL(J,Z,Q){return this.getHSL(a5),this.setHSL(a5.h+J,a5.s+Z,a5.l+Q)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Z){return this.r=J.r+Z.r,this.g=J.g+Z.g,this.b=J.b+Z.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Z){return this.r+=(J.r-this.r)*Z,this.g+=(J.g-this.g)*Z,this.b+=(J.b-this.b)*Z,this}lerpColors(J,Z,Q){return this.r=J.r+(Z.r-J.r)*Q,this.g=J.g+(Z.g-J.g)*Q,this.b=J.b+(Z.b-J.b)*Q,this}lerpHSL(J,Z){this.getHSL(a5),J.getHSL(G7);let Q=A9(a5.h,G7.h,Z),$=A9(a5.s,G7.s,Z),W=A9(a5.l,G7.l,Z);return this.setHSL(Q,$,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Z=this.r,Q=this.g,$=this.b,W=J.elements;return this.r=W[0]*Z+W[3]*Q+W[6]*$,this.g=W[1]*Z+W[4]*Q+W[7]*$,this.b=W[2]*Z+W[5]*Q+W[8]*$,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Z=0){return this.r=J[Z],this.g=J[Z+1],this.b=J[Z+2],this}toArray(J=[],Z=0){return J[Z]=this.r,J[Z+1]=this.g,J[Z+2]=this.b,J}fromBufferAttribute(J,Z){return this.r=J.getX(Z),this.g=J.getY(Z),this.b=J.getZ(Z),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var x8=new P0;P0.NAMES=L$;var k4=0;class x5 extends R6{static get type(){return"Material"}get type(){return this.constructor.type}set type(J){}constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:k4++}),this.uuid=B5(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new P0(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Z in J){let Q=J[Z];if(Q===void 0){console.warn(`THREE.Material: parameter '${Z}' has value of undefined.`);continue}let $=this[Z];if($===void 0){console.warn(`THREE.Material: '${Z}' is not a property of THREE.${this.type}.`);continue}if($&&$.isColor)$.set(Q);else if($&&$.isVector3&&(Q&&Q.isVector3))$.copy(Q);else this[Z]=Q}}toJSON(J){let Z=J===void 0||typeof J==="string";if(Z)J={textures:{},images:{}};let Q={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.color&&this.color.isColor)Q.color=this.color.getHex();if(this.roughness!==void 0)Q.roughness=this.roughness;if(this.metalness!==void 0)Q.metalness=this.metalness;if(this.sheen!==void 0)Q.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Q.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Q.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Q.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Q.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Q.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Q.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Q.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Q.shininess=this.shininess;if(this.clearcoat!==void 0)Q.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Q.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Q.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Q.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Q.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Q.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.dispersion!==void 0)Q.dispersion=this.dispersion;if(this.iridescence!==void 0)Q.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Q.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Q.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Q.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Q.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Q.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Q.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Q.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Q.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Q.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Q.lightMap=this.lightMap.toJSON(J).uuid,Q.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Q.aoMap=this.aoMap.toJSON(J).uuid,Q.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Q.bumpMap=this.bumpMap.toJSON(J).uuid,Q.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Q.normalMap=this.normalMap.toJSON(J).uuid,Q.normalMapType=this.normalMapType,Q.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Q.displacementMap=this.displacementMap.toJSON(J).uuid,Q.displacementScale=this.displacementScale,Q.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Q.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Q.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Q.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Q.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Q.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Q.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Q.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Q.combine=this.combine}if(this.envMapRotation!==void 0)Q.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Q.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Q.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Q.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Q.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Q.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Q.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Q.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Q.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Q.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Q.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Q.size=this.size;if(this.shadowSide!==null)Q.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Q.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Q.blending=this.blending;if(this.side!==0)Q.side=this.side;if(this.vertexColors===!0)Q.vertexColors=!0;if(this.opacity<1)Q.opacity=this.opacity;if(this.transparent===!0)Q.transparent=!0;if(this.blendSrc!==204)Q.blendSrc=this.blendSrc;if(this.blendDst!==205)Q.blendDst=this.blendDst;if(this.blendEquation!==100)Q.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Q.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Q.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Q.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Q.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Q.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Q.depthFunc=this.depthFunc;if(this.depthTest===!1)Q.depthTest=this.depthTest;if(this.depthWrite===!1)Q.depthWrite=this.depthWrite;if(this.colorWrite===!1)Q.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Q.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Q.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Q.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Q.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Q.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Q.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Q.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Q.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Q.rotation=this.rotation;if(this.polygonOffset===!0)Q.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Q.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Q.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Q.linewidth=this.linewidth;if(this.dashSize!==void 0)Q.dashSize=this.dashSize;if(this.gapSize!==void 0)Q.gapSize=this.gapSize;if(this.scale!==void 0)Q.scale=this.scale;if(this.dithering===!0)Q.dithering=!0;if(this.alphaTest>0)Q.alphaTest=this.alphaTest;if(this.alphaHash===!0)Q.alphaHash=!0;if(this.alphaToCoverage===!0)Q.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Q.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Q.forceSinglePass=!0;if(this.wireframe===!0)Q.wireframe=!0;if(this.wireframeLinewidth>1)Q.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Q.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Q.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Q.flatShading=!0;if(this.visible===!1)Q.visible=!1;if(this.toneMapped===!1)Q.toneMapped=!1;if(this.fog===!1)Q.fog=!1;if(Object.keys(this.userData).length>0)Q.userData=this.userData;function $(W){let Y=[];for(let K in W){let X=W[K];delete X.metadata,Y.push(X)}return Y}if(Z){let W=$(J.textures),Y=$(J.images);if(W.length>0)Q.textures=W;if(Y.length>0)Q.images=Y}return Q}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Z=J.clippingPlanes,Q=null;if(Z!==null){let $=Z.length;Q=Array($);for(let W=0;W!==$;++W)Q[W]=Z[W].clone()}return this.clippingPlanes=Q,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class r8 extends x5{static get type(){return"MeshBasicMaterial"}constructor(J){super();this.isMeshBasicMaterial=!0,this.color=new P0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _5,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var C8=new w,U7=new o;class O8{constructor(J,Z,Q=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=Z,this.count=J!==void 0?J.length/Z:0,this.normalized=Q,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,Z,Q){J*=this.itemSize,Q*=Z.itemSize;for(let $=0,W=this.itemSize;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Z=0,Q=this.count;Z<Q;Z++)U7.fromBufferAttribute(this,Z),U7.applyMatrix3(J),this.setXY(Z,U7.x,U7.y);else if(this.itemSize===3)for(let Z=0,Q=this.count;Z<Q;Z++)C8.fromBufferAttribute(this,Z),C8.applyMatrix3(J),this.setXYZ(Z,C8.x,C8.y,C8.z);return this}applyMatrix4(J){for(let Z=0,Q=this.count;Z<Q;Z++)C8.fromBufferAttribute(this,Z),C8.applyMatrix4(J),this.setXYZ(Z,C8.x,C8.y,C8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)C8.fromBufferAttribute(this,Z),C8.applyNormalMatrix(J),this.setXYZ(Z,C8.x,C8.y,C8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)C8.fromBufferAttribute(this,Z),C8.transformDirection(J),this.setXYZ(Z,C8.x,C8.y,C8.z);return this}set(J,Z=0){return this.array.set(J,Z),this}getComponent(J,Z){let Q=this.array[J*this.itemSize+Z];if(this.normalized)Q=V5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=H8(Q,this.array);return this.array[J*this.itemSize+Z]=Q,this}getX(J){let Z=this.array[J*this.itemSize];if(this.normalized)Z=V5(Z,this.array);return Z}setX(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.array[J*this.itemSize]=Z,this}getY(J){let Z=this.array[J*this.itemSize+1];if(this.normalized)Z=V5(Z,this.array);return Z}setY(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.array[J*this.itemSize+1]=Z,this}getZ(J){let Z=this.array[J*this.itemSize+2];if(this.normalized)Z=V5(Z,this.array);return Z}setZ(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.array[J*this.itemSize+2]=Z,this}getW(J){let Z=this.array[J*this.itemSize+3];if(this.normalized)Z=V5(Z,this.array);return Z}setW(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.array[J*this.itemSize+3]=Z,this}setXY(J,Z,Q){if(J*=this.itemSize,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J*=this.itemSize,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array),$=H8($,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J*=this.itemSize,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array),$=H8($,this.array),W=H8(W,this.array);return this.array[J+0]=Z,this.array[J+1]=Q,this.array[J+2]=$,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class $Z extends O8{constructor(J,Z,Q){super(new Uint16Array(J),Z,Q)}}class WZ extends O8{constructor(J,Z,Q){super(new Uint32Array(J),Z,Q)}}class e0 extends O8{constructor(J,Z,Q){super(new Float32Array(J),Z,Q)}}var P4=0,Q5=new X8,SJ=new N8,b6=new w,a8=new J6,N9=new J6,S8=new w;class U8 extends R6{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P4++}),this.uuid=B5(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((M$(J))?WZ:$Z)(J,1);else this.index=J;return this}setIndirect(J){return this.indirect=J,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Z){return this.attributes[J]=Z,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Z,Q=0){this.groups.push({start:J,count:Z,materialIndex:Q})}clearGroups(){this.groups=[]}setDrawRange(J,Z){this.drawRange.start=J,this.drawRange.count=Z}applyMatrix4(J){let Z=this.attributes.position;if(Z!==void 0)Z.applyMatrix4(J),Z.needsUpdate=!0;let Q=this.attributes.normal;if(Q!==void 0){let W=new s0().getNormalMatrix(J);Q.applyNormalMatrix(W),Q.needsUpdate=!0}let $=this.attributes.tangent;if($!==void 0)$.transformDirection(J),$.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return Q5.makeRotationFromQuaternion(J),this.applyMatrix4(Q5),this}rotateX(J){return Q5.makeRotationX(J),this.applyMatrix4(Q5),this}rotateY(J){return Q5.makeRotationY(J),this.applyMatrix4(Q5),this}rotateZ(J){return Q5.makeRotationZ(J),this.applyMatrix4(Q5),this}translate(J,Z,Q){return Q5.makeTranslation(J,Z,Q),this.applyMatrix4(Q5),this}scale(J,Z,Q){return Q5.makeScale(J,Z,Q),this.applyMatrix4(Q5),this}lookAt(J){return SJ.lookAt(J),SJ.updateMatrix(),this.applyMatrix4(SJ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(b6).negate(),this.translate(b6.x,b6.y,b6.z),this}setFromPoints(J){let Z=this.getAttribute("position");if(Z===void 0){let Q=[];for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.push(Y.x,Y.y,Y.z||0)}this.setAttribute("position",new e0(Q,3))}else{for(let Q=0,$=Z.count;Q<$;Q++){let W=J[Q];Z.setXYZ(Q,W.x,W.y,W.z||0)}if(J.length>Z.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Z.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new J6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Z)for(let Q=0,$=Z.length;Q<$;Q++){let W=Z[Q];if(a8.setFromBufferAttribute(W),this.morphTargetsRelative)S8.addVectors(this.boundingBox.min,a8.min),this.boundingBox.expandByPoint(S8),S8.addVectors(this.boundingBox.max,a8.max),this.boundingBox.expandByPoint(S8);else this.boundingBox.expandByPoint(a8.min),this.boundingBox.expandByPoint(a8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Z6;let J=this.attributes.position,Z=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(J){let Q=this.boundingSphere.center;if(a8.setFromBufferAttribute(J),Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W];if(N9.setFromBufferAttribute(K),this.morphTargetsRelative)S8.addVectors(a8.min,N9.min),a8.expandByPoint(S8),S8.addVectors(a8.max,N9.max),a8.expandByPoint(S8);else a8.expandByPoint(N9.min),a8.expandByPoint(N9.max)}a8.getCenter(Q);let $=0;for(let W=0,Y=J.count;W<Y;W++)S8.fromBufferAttribute(J,W),$=Math.max($,Q.distanceToSquared(S8));if(Z)for(let W=0,Y=Z.length;W<Y;W++){let K=Z[W],X=this.morphTargetsRelative;for(let H=0,q=K.count;H<q;H++){if(S8.fromBufferAttribute(K,H),X)b6.fromBufferAttribute(J,H),S8.add(b6);$=Math.max($,Q.distanceToSquared(S8))}}if(this.boundingSphere.radius=Math.sqrt($),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Z=this.attributes;if(J===null||Z.position===void 0||Z.normal===void 0||Z.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Q,normal:$,uv:W}=Z;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new O8(new Float32Array(4*Q.count),4));let Y=this.getAttribute("tangent"),K=[],X=[];for(let B=0;B<Q.count;B++)K[B]=new w,X[B]=new w;let H=new w,q=new w,G=new w,V=new o,U=new o,F=new o,N=new w,R=new w;function D(B,S,z){H.fromBufferAttribute(Q,B),q.fromBufferAttribute(Q,S),G.fromBufferAttribute(Q,z),V.fromBufferAttribute(W,B),U.fromBufferAttribute(W,S),F.fromBufferAttribute(W,z),q.sub(H),G.sub(H),U.sub(V),F.sub(V);let _=1/(U.x*F.y-F.x*U.y);if(!isFinite(_))return;N.copy(q).multiplyScalar(F.y).addScaledVector(G,-U.y).multiplyScalar(_),R.copy(G).multiplyScalar(U.x).addScaledVector(q,-F.x).multiplyScalar(_),K[B].add(N),K[S].add(N),K[z].add(N),X[B].add(R),X[S].add(R),X[z].add(R)}let E=this.groups;if(E.length===0)E=[{start:0,count:J.count}];for(let B=0,S=E.length;B<S;++B){let z=E[B],_=z.start,v=z.count;for(let x=_,h=_+v;x<h;x+=3)D(J.getX(x+0),J.getX(x+1),J.getX(x+2))}let M=new w,O=new w,L=new w,A=new w;function k(B){L.fromBufferAttribute($,B),A.copy(L);let S=K[B];M.copy(S),M.sub(L.multiplyScalar(L.dot(S))).normalize(),O.crossVectors(A,S);let _=O.dot(X[B])<0?-1:1;Y.setXYZW(B,M.x,M.y,M.z,_)}for(let B=0,S=E.length;B<S;++B){let z=E[B],_=z.start,v=z.count;for(let x=_,h=_+v;x<h;x+=3)k(J.getX(x+0)),k(J.getX(x+1)),k(J.getX(x+2))}}computeVertexNormals(){let J=this.index,Z=this.getAttribute("position");if(Z!==void 0){let Q=this.getAttribute("normal");if(Q===void 0)Q=new O8(new Float32Array(Z.count*3),3),this.setAttribute("normal",Q);else for(let V=0,U=Q.count;V<U;V++)Q.setXYZ(V,0,0,0);let $=new w,W=new w,Y=new w,K=new w,X=new w,H=new w,q=new w,G=new w;if(J)for(let V=0,U=J.count;V<U;V+=3){let F=J.getX(V+0),N=J.getX(V+1),R=J.getX(V+2);$.fromBufferAttribute(Z,F),W.fromBufferAttribute(Z,N),Y.fromBufferAttribute(Z,R),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),K.fromBufferAttribute(Q,F),X.fromBufferAttribute(Q,N),H.fromBufferAttribute(Q,R),K.add(q),X.add(q),H.add(q),Q.setXYZ(F,K.x,K.y,K.z),Q.setXYZ(N,X.x,X.y,X.z),Q.setXYZ(R,H.x,H.y,H.z)}else for(let V=0,U=Z.count;V<U;V+=3)$.fromBufferAttribute(Z,V+0),W.fromBufferAttribute(Z,V+1),Y.fromBufferAttribute(Z,V+2),q.subVectors(Y,W),G.subVectors($,W),q.cross(G),Q.setXYZ(V+0,q.x,q.y,q.z),Q.setXYZ(V+1,q.x,q.y,q.z),Q.setXYZ(V+2,q.x,q.y,q.z);this.normalizeNormals(),Q.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Z=0,Q=J.count;Z<Q;Z++)S8.fromBufferAttribute(J,Z),S8.normalize(),J.setXYZ(Z,S8.x,S8.y,S8.z)}toNonIndexed(){function J(K,X){let{array:H,itemSize:q,normalized:G}=K,V=new H.constructor(X.length*q),U=0,F=0;for(let N=0,R=X.length;N<R;N++){if(K.isInterleavedBufferAttribute)U=X[N]*K.data.stride+K.offset;else U=X[N]*q;for(let D=0;D<q;D++)V[F++]=H[U++]}return new O8(V,q,G)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Z=new U8,Q=this.index.array,$=this.attributes;for(let K in $){let X=$[K],H=J(X,Q);Z.setAttribute(K,H)}let W=this.morphAttributes;for(let K in W){let X=[],H=W[K];for(let q=0,G=H.length;q<G;q++){let V=H[q],U=J(V,Q);X.push(U)}Z.morphAttributes[K]=X}Z.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;for(let K=0,X=Y.length;K<X;K++){let H=Y[K];Z.addGroup(H.start,H.count,H.materialIndex)}return Z}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let X=this.parameters;for(let H in X)if(X[H]!==void 0)J[H]=X[H];return J}J.data={attributes:{}};let Z=this.index;if(Z!==null)J.data.index={type:Z.array.constructor.name,array:Array.prototype.slice.call(Z.array)};let Q=this.attributes;for(let X in Q){let H=Q[X];J.data.attributes[X]=H.toJSON(J.data)}let $={},W=!1;for(let X in this.morphAttributes){let H=this.morphAttributes[X],q=[];for(let G=0,V=H.length;G<V;G++){let U=H[G];q.push(U.toJSON(J.data))}if(q.length>0)$[X]=q,W=!0}if(W)J.data.morphAttributes=$,J.data.morphTargetsRelative=this.morphTargetsRelative;let Y=this.groups;if(Y.length>0)J.data.groups=JSON.parse(JSON.stringify(Y));let K=this.boundingSphere;if(K!==null)J.data.boundingSphere={center:K.center.toArray(),radius:K.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Z={};this.name=J.name;let Q=J.index;if(Q!==null)this.setIndex(Q.clone(Z));let $=J.attributes;for(let H in $){let q=$[H];this.setAttribute(H,q.clone(Z))}let W=J.morphAttributes;for(let H in W){let q=[],G=W[H];for(let V=0,U=G.length;V<U;V++)q.push(G[V].clone(Z));this.morphAttributes[H]=q}this.morphTargetsRelative=J.morphTargetsRelative;let Y=J.groups;for(let H=0,q=Y.length;H<q;H++){let G=Y[H];this.addGroup(G.start,G.count,G.materialIndex)}let K=J.boundingBox;if(K!==null)this.boundingBox=K.clone();let X=J.boundingSphere;if(X!==null)this.boundingSphere=X.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var DQ=new X8,U6=new d7,V7=new Z6,NQ=new w,F7=new w,E7=new w,D7=new w,vJ=new w,N7=new w,OQ=new w,O7=new w;class H0 extends N8{constructor(J=new U8,Z=new r8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){if(super.copy(J,Z),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}getVertexPosition(J,Z){let Q=this.geometry,$=Q.attributes.position,W=Q.morphAttributes.position,Y=Q.morphTargetsRelative;Z.fromBufferAttribute($,J);let K=this.morphTargetInfluences;if(W&&K){N7.set(0,0,0);for(let X=0,H=W.length;X<H;X++){let q=K[X],G=W[X];if(q===0)continue;if(vJ.fromBufferAttribute(G,J),Y)N7.addScaledVector(vJ,q);else N7.addScaledVector(vJ.sub(Z),q)}Z.add(N7)}return Z}raycast(J,Z){let Q=this.geometry,$=this.material,W=this.matrixWorld;if($===void 0)return;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(V7.copy(Q.boundingSphere),V7.applyMatrix4(W),U6.copy(J.ray).recast(J.near),V7.containsPoint(U6.origin)===!1){if(U6.intersectSphere(V7,NQ)===null)return;if(U6.origin.distanceToSquared(NQ)>(J.far-J.near)**2)return}if(DQ.copy(W).invert(),U6.copy(J.ray).applyMatrix4(DQ),Q.boundingBox!==null){if(U6.intersectsBox(Q.boundingBox)===!1)return}this._computeIntersections(J,Z,U6)}_computeIntersections(J,Z,Q){let $,W=this.geometry,Y=this.material,K=W.index,X=W.attributes.position,H=W.attributes.uv,q=W.attributes.uv1,G=W.attributes.normal,V=W.groups,U=W.drawRange;if(K!==null)if(Array.isArray(Y))for(let F=0,N=V.length;F<N;F++){let R=V[F],D=Y[R.materialIndex],E=Math.max(R.start,U.start),M=Math.min(K.count,Math.min(R.start+R.count,U.start+U.count));for(let O=E,L=M;O<L;O+=3){let A=K.getX(O),k=K.getX(O+1),B=K.getX(O+2);if($=R7(this,D,J,Q,H,q,G,A,k,B),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let F=Math.max(0,U.start),N=Math.min(K.count,U.start+U.count);for(let R=F,D=N;R<D;R+=3){let E=K.getX(R),M=K.getX(R+1),O=K.getX(R+2);if($=R7(this,Y,J,Q,H,q,G,E,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}else if(X!==void 0)if(Array.isArray(Y))for(let F=0,N=V.length;F<N;F++){let R=V[F],D=Y[R.materialIndex],E=Math.max(R.start,U.start),M=Math.min(X.count,Math.min(R.start+R.count,U.start+U.count));for(let O=E,L=M;O<L;O+=3){let A=O,k=O+1,B=O+2;if($=R7(this,D,J,Q,H,q,G,A,k,B),$)$.faceIndex=Math.floor(O/3),$.face.materialIndex=R.materialIndex,Z.push($)}}else{let F=Math.max(0,U.start),N=Math.min(X.count,U.start+U.count);for(let R=F,D=N;R<D;R+=3){let E=R,M=R+1,O=R+2;if($=R7(this,Y,J,Q,H,q,G,E,M,O),$)$.faceIndex=Math.floor(R/3),Z.push($)}}}}function A4(J,Z,Q,$,W,Y,K,X){let H;if(Z.side===1)H=$.intersectTriangle(K,Y,W,!0,X);else H=$.intersectTriangle(W,Y,K,Z.side===0,X);if(H===null)return null;O7.copy(X),O7.applyMatrix4(J.matrixWorld);let q=Q.ray.origin.distanceTo(O7);if(q<Q.near||q>Q.far)return null;return{distance:q,point:O7.clone(),object:J}}function R7(J,Z,Q,$,W,Y,K,X,H,q){J.getVertexPosition(X,F7),J.getVertexPosition(H,E7),J.getVertexPosition(q,D7);let G=A4(J,Z,Q,$,F7,E7,D7,OQ);if(G){let V=new w;if($5.getBarycoord(OQ,F7,E7,D7,V),W)G.uv=$5.getInterpolatedAttribute(W,X,H,q,V,new o);if(Y)G.uv1=$5.getInterpolatedAttribute(Y,X,H,q,V,new o);if(K){if(G.normal=$5.getInterpolatedAttribute(K,X,H,q,V,new w),G.normal.dot($.direction)>0)G.normal.multiplyScalar(-1)}let U={a:X,b:H,c:q,normal:new w,materialIndex:0};$5.getNormal(F7,E7,D7,U.normal),G.face=U,G.barycoord=V}return G}class p8 extends U8{constructor(J=1,Z=1,Q=1,$=1,W=1,Y=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Z,depth:Q,widthSegments:$,heightSegments:W,depthSegments:Y};let K=this;$=Math.floor($),W=Math.floor(W),Y=Math.floor(Y);let X=[],H=[],q=[],G=[],V=0,U=0;F("z","y","x",-1,-1,Q,Z,J,Y,W,0),F("z","y","x",1,-1,Q,Z,-J,Y,W,1),F("x","z","y",1,1,J,Q,Z,$,Y,2),F("x","z","y",1,-1,J,Q,-Z,$,Y,3),F("x","y","z",1,-1,J,Z,Q,$,W,4),F("x","y","z",-1,-1,J,Z,-Q,$,W,5),this.setIndex(X),this.setAttribute("position",new e0(H,3)),this.setAttribute("normal",new e0(q,3)),this.setAttribute("uv",new e0(G,2));function F(N,R,D,E,M,O,L,A,k,B,S){let z=O/k,_=L/B,v=O/2,x=L/2,h=A/2,p=k+1,n=B+1,m=0,r=0,l=new w;for(let E0=0;E0<n;E0++){let D0=E0*_-x;for(let f0=0;f0<p;f0++){let d0=f0*z-v;l[N]=d0*E,l[R]=D0*M,l[D]=h,H.push(l.x,l.y,l.z),l[N]=0,l[R]=0,l[D]=A>0?1:-1,q.push(l.x,l.y,l.z),G.push(f0/k),G.push(1-E0/B),m+=1}}for(let E0=0;E0<B;E0++)for(let D0=0;D0<k;D0++){let f0=V+D0+p*E0,d0=V+D0+p*(E0+1),a=V+(D0+1)+p*(E0+1),X0=V+(D0+1)+p*E0;X.push(f0,d0,X0),X.push(d0,a,X0),r+=6}K.addGroup(U,r,S),U+=r,V+=m}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new p8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function a6(J){let Z={};for(let Q in J){Z[Q]={};for(let $ in J[Q]){let W=J[Q][$];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Z[Q][$]=null;else Z[Q][$]=W.clone();else if(Array.isArray(W))Z[Q][$]=W.slice();else Z[Q][$]=W}}return Z}function l8(J){let Z={};for(let Q=0;Q<J.length;Q++){let $=a6(J[Q]);for(let W in $)Z[W]=$[W]}return Z}function w4(J){let Z=[];for(let Q=0;Q<J.length;Q++)Z.push(J[Q].clone());return Z}function C$(J){let Z=J.getRenderTarget();if(Z===null)return J.outputColorSpace;if(Z.isXRRenderTarget===!0)return Z.texture.colorSpace;return J8.workingColorSpace}var Q6={clone:a6,merge:l8},I4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _8 extends x5{static get type(){return"ShaderMaterial"}constructor(J){super();if(this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I4,this.fragmentShader=T4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=a6(J.uniforms),this.uniformsGroups=w4(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let Z=super.toJSON(J);Z.glslVersion=this.glslVersion,Z.uniforms={};for(let $ in this.uniforms){let Y=this.uniforms[$].value;if(Y&&Y.isTexture)Z.uniforms[$]={type:"t",value:Y.toJSON(J).uuid};else if(Y&&Y.isColor)Z.uniforms[$]={type:"c",value:Y.getHex()};else if(Y&&Y.isVector2)Z.uniforms[$]={type:"v2",value:Y.toArray()};else if(Y&&Y.isVector3)Z.uniforms[$]={type:"v3",value:Y.toArray()};else if(Y&&Y.isVector4)Z.uniforms[$]={type:"v4",value:Y.toArray()};else if(Y&&Y.isMatrix3)Z.uniforms[$]={type:"m3",value:Y.toArray()};else if(Y&&Y.isMatrix4)Z.uniforms[$]={type:"m4",value:Y.toArray()};else Z.uniforms[$]={value:Y}}if(Object.keys(this.defines).length>0)Z.defines=this.defines;Z.vertexShader=this.vertexShader,Z.fragmentShader=this.fragmentShader,Z.lights=this.lights,Z.clipping=this.clipping;let Q={};for(let $ in this.extensions)if(this.extensions[$]===!0)Q[$]=!0;if(Object.keys(Q).length>0)Z.extensions=Q;return Z}}class YZ extends N8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X8,this.projectionMatrix=new X8,this.projectionMatrixInverse=new X8,this.coordinateSystem=2000}copy(J,Z){return super.copy(J,Z),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,Z){super.updateWorldMatrix(J,Z),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var r5=new w,RQ=new o,MQ=new o;class d8 extends YZ{constructor(J=50,Z=1,Q=0.1,$=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Q,this.far=$,this.focus=10,this.aspect=Z,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Z=0.5*this.getFilmHeight()/J;this.fov=v9*2*Math.atan(Z),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(P9*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return v9*2*Math.atan(Math.tan(P9*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Z,Q){r5.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(r5.x,r5.y).multiplyScalar(-J/r5.z),r5.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(r5.x,r5.y).multiplyScalar(-J/r5.z)}getViewSize(J,Z){return this.getViewBounds(J,RQ,MQ),Z.subVectors(MQ,RQ)}setViewOffset(J,Z,Q,$,W,Y){if(this.aspect=J/Z,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Z=J*Math.tan(P9*0.5*this.fov)/this.zoom,Q=2*Z,$=this.aspect*Q,W=-0.5*$,Y=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:X,fullHeight:H}=Y;W+=Y.offsetX*$/X,Z-=Y.offsetY*Q/H,$*=Y.width/X,Q*=Y.height/H}let K=this.filmOffset;if(K!==0)W+=J*K/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+$,Z,Z-Q,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.fov=this.fov,Z.object.zoom=this.zoom,Z.object.near=this.near,Z.object.far=this.far,Z.object.focus=this.focus,Z.object.aspect=this.aspect,this.view!==null)Z.object.view=Object.assign({},this.view);return Z.object.filmGauge=this.filmGauge,Z.object.filmOffset=this.filmOffset,Z}}var p6=-90,g6=1;class k$ extends N8{constructor(J,Z,Q){super();this.type="CubeCamera",this.renderTarget=Q,this.coordinateSystem=null,this.activeMipmapLevel=0;let $=new d8(p6,g6,J,Z);$.layers=this.layers,this.add($);let W=new d8(p6,g6,J,Z);W.layers=this.layers,this.add(W);let Y=new d8(p6,g6,J,Z);Y.layers=this.layers,this.add(Y);let K=new d8(p6,g6,J,Z);K.layers=this.layers,this.add(K);let X=new d8(p6,g6,J,Z);X.layers=this.layers,this.add(X);let H=new d8(p6,g6,J,Z);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,Z=this.children.concat(),[Q,$,W,Y,K,X]=Z;for(let H of Z)this.remove(H);if(J===2000)Q.up.set(0,1,0),Q.lookAt(1,0,0),$.up.set(0,1,0),$.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),Y.up.set(0,0,1),Y.lookAt(0,-1,0),K.up.set(0,1,0),K.lookAt(0,0,1),X.up.set(0,1,0),X.lookAt(0,0,-1);else if(J===2001)Q.up.set(0,-1,0),Q.lookAt(-1,0,0),$.up.set(0,-1,0),$.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),Y.up.set(0,0,-1),Y.lookAt(0,-1,0),K.up.set(0,-1,0),K.lookAt(0,0,1),X.up.set(0,-1,0),X.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of Z)this.add(H),H.updateMatrixWorld()}update(J,Z){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Q,activeMipmapLevel:$}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,Y,K,X,H,q]=this.children,G=J.getRenderTarget(),V=J.getActiveCubeFace(),U=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let N=Q.texture.generateMipmaps;Q.texture.generateMipmaps=!1,J.setRenderTarget(Q,0,$),J.render(Z,W),J.setRenderTarget(Q,1,$),J.render(Z,Y),J.setRenderTarget(Q,2,$),J.render(Z,K),J.setRenderTarget(Q,3,$),J.render(Z,X),J.setRenderTarget(Q,4,$),J.render(Z,H),Q.texture.generateMipmaps=N,J.setRenderTarget(Q,5,$),J.render(Z,q),J.setRenderTarget(G,V,U),J.xr.enabled=F,Q.texture.needsPMREMUpdate=!0}}class KZ extends h8{constructor(J,Z,Q,$,W,Y,K,X,H,q){J=J!==void 0?J:[],Z=Z!==void 0?Z:301;super(J,Z,Q,$,W,Y,K,X,H,q);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class P$ extends b8{constructor(J=1,Z={}){super(J,J,Z);this.isWebGLCubeRenderTarget=!0;let Q={width:J,height:J,depth:1},$=[Q,Q,Q,Q,Q,Q];this.texture=new KZ($,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=Z.generateMipmaps!==void 0?Z.generateMipmaps:!1,this.texture.minFilter=Z.minFilter!==void 0?Z.minFilter:1006}fromEquirectangularTexture(J,Z){this.texture.type=Z.type,this.texture.colorSpace=Z.colorSpace,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.minFilter=Z.minFilter,this.texture.magFilter=Z.magFilter;let Q={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},$=new p8(5,5,5),W=new _8({name:"CubemapFromEquirect",uniforms:a6(Q.uniforms),vertexShader:Q.vertexShader,fragmentShader:Q.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=Z;let Y=new H0($,W),K=Z.minFilter;if(Z.minFilter===1008)Z.minFilter=1006;return new k$(1,10,this).update(J,Y),Z.minFilter=K,Y.geometry.dispose(),Y.material.dispose(),this}clear(J,Z,Q,$){let W=J.getRenderTarget();for(let Y=0;Y<6;Y++)J.setRenderTarget(this,Y),J.clear(Z,Q,$);J.setRenderTarget(W)}}var jJ=new w,S4=new w,v4=new s0;class t5{constructor(J=new w(1,0,0),Z=0){this.isPlane=!0,this.normal=J,this.constant=Z}set(J,Z){return this.normal.copy(J),this.constant=Z,this}setComponents(J,Z,Q,$){return this.normal.set(J,Z,Q),this.constant=$,this}setFromNormalAndCoplanarPoint(J,Z){return this.normal.copy(J),this.constant=-Z.dot(this.normal),this}setFromCoplanarPoints(J,Z,Q){let $=jJ.subVectors(Q,Z).cross(S4.subVectors(J,Z)).normalize();return this.setFromNormalAndCoplanarPoint($,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Z){return Z.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Z){let Q=J.delta(jJ),$=this.normal.dot(Q);if($===0){if(this.distanceToPoint(J.start)===0)return Z.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/$;if(W<0||W>1)return null;return Z.copy(J.start).addScaledVector(Q,W)}intersectsLine(J){let Z=this.distanceToPoint(J.start),Q=this.distanceToPoint(J.end);return Z<0&&Q>0||Q<0&&Z>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Z){let Q=Z||v4.getNormalMatrix(J),$=this.coplanarPoint(jJ).applyMatrix4(J),W=this.normal.applyMatrix3(Q).normalize();return this.constant=-$.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var V6=new Z6,M7=new w;class c7{constructor(J=new t5,Z=new t5,Q=new t5,$=new t5,W=new t5,Y=new t5){this.planes=[J,Z,Q,$,W,Y]}set(J,Z,Q,$,W,Y){let K=this.planes;return K[0].copy(J),K[1].copy(Z),K[2].copy(Q),K[3].copy($),K[4].copy(W),K[5].copy(Y),this}copy(J){let Z=this.planes;for(let Q=0;Q<6;Q++)Z[Q].copy(J.planes[Q]);return this}setFromProjectionMatrix(J,Z=2000){let Q=this.planes,$=J.elements,W=$[0],Y=$[1],K=$[2],X=$[3],H=$[4],q=$[5],G=$[6],V=$[7],U=$[8],F=$[9],N=$[10],R=$[11],D=$[12],E=$[13],M=$[14],O=$[15];if(Q[0].setComponents(X-W,V-H,R-U,O-D).normalize(),Q[1].setComponents(X+W,V+H,R+U,O+D).normalize(),Q[2].setComponents(X+Y,V+q,R+F,O+E).normalize(),Q[3].setComponents(X-Y,V-q,R-F,O-E).normalize(),Q[4].setComponents(X-K,V-G,R-N,O-M).normalize(),Z===2000)Q[5].setComponents(X+K,V+G,R+N,O+M).normalize();else if(Z===2001)Q[5].setComponents(K,G,N,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Z);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();V6.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Z=J.geometry;if(Z.boundingSphere===null)Z.computeBoundingSphere();V6.copy(Z.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(V6)}intersectsSprite(J){return V6.center.set(0,0,0),V6.radius=0.7071067811865476,V6.applyMatrix4(J.matrixWorld),this.intersectsSphere(V6)}intersectsSphere(J){let Z=this.planes,Q=J.center,$=-J.radius;for(let W=0;W<6;W++)if(Z[W].distanceToPoint(Q)<$)return!1;return!0}intersectsBox(J){let Z=this.planes;for(let Q=0;Q<6;Q++){let $=Z[Q];if(M7.x=$.normal.x>0?J.max.x:J.min.x,M7.y=$.normal.y>0?J.max.y:J.min.y,M7.z=$.normal.z>0?J.max.z:J.min.z,$.distanceToPoint(M7)<0)return!1}return!0}containsPoint(J){let Z=this.planes;for(let Q=0;Q<6;Q++)if(Z[Q].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function A$(){let J=null,Z=!1,Q=null,$=null;function W(Y,K){Q(Y,K),$=J.requestAnimationFrame(W)}return{start:function(){if(Z===!0)return;if(Q===null)return;$=J.requestAnimationFrame(W),Z=!0},stop:function(){J.cancelAnimationFrame($),Z=!1},setAnimationLoop:function(Y){Q=Y},setContext:function(Y){J=Y}}}function j4(J){let Z=new WeakMap;function Q(X,H){let{array:q,usage:G}=X,V=q.byteLength,U=J.createBuffer();J.bindBuffer(H,U),J.bufferData(H,q,G),X.onUploadCallback();let F;if(q instanceof Float32Array)F=J.FLOAT;else if(q instanceof Uint16Array)if(X.isFloat16BufferAttribute)F=J.HALF_FLOAT;else F=J.UNSIGNED_SHORT;else if(q instanceof Int16Array)F=J.SHORT;else if(q instanceof Uint32Array)F=J.UNSIGNED_INT;else if(q instanceof Int32Array)F=J.INT;else if(q instanceof Int8Array)F=J.BYTE;else if(q instanceof Uint8Array)F=J.UNSIGNED_BYTE;else if(q instanceof Uint8ClampedArray)F=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+q);return{buffer:U,type:F,bytesPerElement:q.BYTES_PER_ELEMENT,version:X.version,size:V}}function $(X,H,q){let{array:G,updateRanges:V}=H;if(J.bindBuffer(q,X),V.length===0)J.bufferSubData(q,0,G);else{V.sort((F,N)=>F.start-N.start);let U=0;for(let F=1;F<V.length;F++){let N=V[U],R=V[F];if(R.start<=N.start+N.count+1)N.count=Math.max(N.count,R.start+R.count-N.start);else++U,V[U]=R}V.length=U+1;for(let F=0,N=V.length;F<N;F++){let R=V[F];J.bufferSubData(q,R.start*G.BYTES_PER_ELEMENT,G,R.start,R.count)}H.clearUpdateRanges()}H.onUploadCallback()}function W(X){if(X.isInterleavedBufferAttribute)X=X.data;return Z.get(X)}function Y(X){if(X.isInterleavedBufferAttribute)X=X.data;let H=Z.get(X);if(H)J.deleteBuffer(H.buffer),Z.delete(X)}function K(X,H){if(X.isInterleavedBufferAttribute)X=X.data;if(X.isGLBufferAttribute){let G=Z.get(X);if(!G||G.version<X.version)Z.set(X,{buffer:X.buffer,type:X.type,bytesPerElement:X.elementSize,version:X.version});return}let q=Z.get(X);if(q===void 0)Z.set(X,Q(X,H));else if(q.version<X.version){if(q.size!==X.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(q.buffer,X,H),q.version=X.version}}return{get:W,remove:Y,update:K}}class h5 extends U8{constructor(J=1,Z=1,Q=1,$=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Z,widthSegments:Q,heightSegments:$};let W=J/2,Y=Z/2,K=Math.floor(Q),X=Math.floor($),H=K+1,q=X+1,G=J/K,V=Z/X,U=[],F=[],N=[],R=[];for(let D=0;D<q;D++){let E=D*V-Y;for(let M=0;M<H;M++){let O=M*G-W;F.push(O,-E,0),N.push(0,0,1),R.push(M/K),R.push(1-D/X)}}for(let D=0;D<X;D++)for(let E=0;E<K;E++){let M=E+H*D,O=E+H*(D+1),L=E+1+H*(D+1),A=E+1+H*D;U.push(M,O,A),U.push(O,L,A)}this.setIndex(U),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new h5(J.width,J.height,J.widthSegments,J.heightSegments)}}var f4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y4=`#ifdef USE_ALPHAHASH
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
#endif`,x4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g4=`#ifdef USE_AOMAP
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
#endif`,u4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m4=`#ifdef USE_BATCHING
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
#endif`,l4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s4=`#ifdef USE_IRIDESCENCE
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
#endif`,i4=`#ifdef USE_BUMPMAP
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
#endif`,o4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$1=`#define PI 3.141592653589793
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
} // validated`,W1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y1=`vec3 transformedNormal = objectNormal;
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
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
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
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,v1=`struct PhysicalMaterial {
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
}`,j1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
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
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JY=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZY=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QY=`#ifdef USE_NORMALMAP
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
#endif`,$Y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WY=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YY=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,KY=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XY=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HY=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qY=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GY=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UY=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VY=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FY=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EY=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NY=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OY=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RY=`float getShadowMask() {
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
}`,MY=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zY=`#ifdef USE_SKINNING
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
#endif`,BY=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_Y=`#ifdef USE_SKINNING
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
#endif`,LY=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CY=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kY=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PY=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,AY=`#ifdef USE_TRANSMISSION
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
#endif`,wY=`#ifdef USE_TRANSMISSION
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
#endif`,IY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SY=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vY=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jY=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fY=`uniform sampler2D t2D;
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
}`,yY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xY=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bY=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pY=`#include <common>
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
}`,gY=`#if DEPTH_PACKING == 3200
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
}`,uY=`#define DISTANCE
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
}`,mY=`#define DISTANCE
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
}`,lY=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dY=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cY=`uniform float scale;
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
}`,nY=`uniform vec3 diffuse;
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
}`,sY=`#include <common>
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
}`,iY=`uniform vec3 diffuse;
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
}`,oY=`#define LAMBERT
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
}`,aY=`#define LAMBERT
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
}`,rY=`#define MATCAP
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
}`,tY=`#define MATCAP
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
}`,eY=`#define NORMAL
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
}`,JK=`#define NORMAL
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
}`,ZK=`#define PHONG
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
}`,QK=`#define PHONG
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
}`,$K=`#define STANDARD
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
}`,WK=`#define STANDARD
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
}`,YK=`#define TOON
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
}`,KK=`#define TOON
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
}`,XK=`uniform float size;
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
}`,HK=`uniform vec3 diffuse;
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
}`,qK=`#include <common>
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
}`,GK=`uniform vec3 color;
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
}`,UK=`uniform float rotation;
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
}`,VK=`uniform vec3 diffuse;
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
}`,o0={alphahash_fragment:f4,alphahash_pars_fragment:y4,alphamap_fragment:x4,alphamap_pars_fragment:h4,alphatest_fragment:b4,alphatest_pars_fragment:p4,aomap_fragment:g4,aomap_pars_fragment:u4,batching_pars_vertex:m4,batching_vertex:l4,begin_vertex:d4,beginnormal_vertex:c4,bsdfs:n4,iridescence_fragment:s4,bumpmap_pars_fragment:i4,clipping_planes_fragment:o4,clipping_planes_pars_fragment:a4,clipping_planes_pars_vertex:r4,clipping_planes_vertex:t4,color_fragment:e4,color_pars_fragment:J1,color_pars_vertex:Z1,color_vertex:Q1,common:$1,cube_uv_reflection_fragment:W1,defaultnormal_vertex:Y1,displacementmap_pars_vertex:K1,displacementmap_vertex:X1,emissivemap_fragment:H1,emissivemap_pars_fragment:q1,colorspace_fragment:G1,colorspace_pars_fragment:U1,envmap_fragment:V1,envmap_common_pars_fragment:F1,envmap_pars_fragment:E1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:P1,envmap_vertex:N1,fog_vertex:O1,fog_pars_vertex:R1,fog_fragment:M1,fog_pars_fragment:z1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:_1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:C1,lights_pars_begin:k1,lights_toon_fragment:A1,lights_toon_pars_fragment:w1,lights_phong_fragment:I1,lights_phong_pars_fragment:T1,lights_physical_fragment:S1,lights_physical_pars_fragment:v1,lights_fragment_begin:j1,lights_fragment_maps:f1,lights_fragment_end:y1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:p1,map_fragment:g1,map_pars_fragment:u1,map_particle_fragment:m1,map_particle_pars_fragment:l1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:c1,morphinstance_vertex:n1,morphcolor_vertex:s1,morphnormal_vertex:i1,morphtarget_pars_vertex:o1,morphtarget_vertex:a1,normal_fragment_begin:r1,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:JY,normal_vertex:ZY,normalmap_pars_fragment:QY,clearcoat_normal_fragment_begin:$Y,clearcoat_normal_fragment_maps:WY,clearcoat_pars_fragment:YY,iridescence_pars_fragment:KY,opaque_fragment:XY,packing:HY,premultiplied_alpha_fragment:qY,project_vertex:GY,dithering_fragment:UY,dithering_pars_fragment:VY,roughnessmap_fragment:FY,roughnessmap_pars_fragment:EY,shadowmap_pars_fragment:DY,shadowmap_pars_vertex:NY,shadowmap_vertex:OY,shadowmask_pars_fragment:RY,skinbase_vertex:MY,skinning_pars_vertex:zY,skinning_vertex:BY,skinnormal_vertex:_Y,specularmap_fragment:LY,specularmap_pars_fragment:CY,tonemapping_fragment:kY,tonemapping_pars_fragment:PY,transmission_fragment:AY,transmission_pars_fragment:wY,uv_pars_fragment:IY,uv_pars_vertex:TY,uv_vertex:SY,worldpos_vertex:vY,background_vert:jY,background_frag:fY,backgroundCube_vert:yY,backgroundCube_frag:xY,cube_vert:hY,cube_frag:bY,depth_vert:pY,depth_frag:gY,distanceRGBA_vert:uY,distanceRGBA_frag:mY,equirect_vert:lY,equirect_frag:dY,linedashed_vert:cY,linedashed_frag:nY,meshbasic_vert:sY,meshbasic_frag:iY,meshlambert_vert:oY,meshlambert_frag:aY,meshmatcap_vert:rY,meshmatcap_frag:tY,meshnormal_vert:eY,meshnormal_frag:JK,meshphong_vert:ZK,meshphong_frag:QK,meshphysical_vert:$K,meshphysical_frag:WK,meshtoon_vert:YK,meshtoon_frag:KK,points_vert:XK,points_frag:HK,shadow_vert:qK,shadow_frag:GK,sprite_vert:UK,sprite_frag:VK},N0={common:{diffuse:{value:new P0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new s0}},envmap:{envMap:{value:null},envMapRotation:{value:new s0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new s0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new s0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new s0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new s0},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new s0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new s0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new s0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new s0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new P0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new P0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0},uvTransform:{value:new s0}},sprite:{diffuse:{value:new P0(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new s0},alphaMap:{value:null},alphaMapTransform:{value:new s0},alphaTest:{value:0}}},z5={basic:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.fog]),vertexShader:o0.meshbasic_vert,fragmentShader:o0.meshbasic_frag},lambert:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new P0(0)}}]),vertexShader:o0.meshlambert_vert,fragmentShader:o0.meshlambert_frag},phong:{uniforms:l8([N0.common,N0.specularmap,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,N0.lights,{emissive:{value:new P0(0)},specular:{value:new P0(1118481)},shininess:{value:30}}]),vertexShader:o0.meshphong_vert,fragmentShader:o0.meshphong_frag},standard:{uniforms:l8([N0.common,N0.envmap,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.roughnessmap,N0.metalnessmap,N0.fog,N0.lights,{emissive:{value:new P0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag},toon:{uniforms:l8([N0.common,N0.aomap,N0.lightmap,N0.emissivemap,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.gradientmap,N0.fog,N0.lights,{emissive:{value:new P0(0)}}]),vertexShader:o0.meshtoon_vert,fragmentShader:o0.meshtoon_frag},matcap:{uniforms:l8([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,N0.fog,{matcap:{value:null}}]),vertexShader:o0.meshmatcap_vert,fragmentShader:o0.meshmatcap_frag},points:{uniforms:l8([N0.points,N0.fog]),vertexShader:o0.points_vert,fragmentShader:o0.points_frag},dashed:{uniforms:l8([N0.common,N0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:o0.linedashed_vert,fragmentShader:o0.linedashed_frag},depth:{uniforms:l8([N0.common,N0.displacementmap]),vertexShader:o0.depth_vert,fragmentShader:o0.depth_frag},normal:{uniforms:l8([N0.common,N0.bumpmap,N0.normalmap,N0.displacementmap,{opacity:{value:1}}]),vertexShader:o0.meshnormal_vert,fragmentShader:o0.meshnormal_frag},sprite:{uniforms:l8([N0.sprite,N0.fog]),vertexShader:o0.sprite_vert,fragmentShader:o0.sprite_frag},background:{uniforms:{uvTransform:{value:new s0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:o0.background_vert,fragmentShader:o0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new s0}},vertexShader:o0.backgroundCube_vert,fragmentShader:o0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:o0.cube_vert,fragmentShader:o0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:o0.equirect_vert,fragmentShader:o0.equirect_frag},distanceRGBA:{uniforms:l8([N0.common,N0.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:o0.distanceRGBA_vert,fragmentShader:o0.distanceRGBA_frag},shadow:{uniforms:l8([N0.lights,N0.fog,{color:{value:new P0(0)},opacity:{value:1}}]),vertexShader:o0.shadow_vert,fragmentShader:o0.shadow_frag}};z5.physical={uniforms:l8([z5.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new s0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new s0},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new s0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new s0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new s0},sheen:{value:0},sheenColor:{value:new P0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new s0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new s0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new s0},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new s0},attenuationDistance:{value:0},attenuationColor:{value:new P0(0)},specularColor:{value:new P0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new s0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new s0},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new s0}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag};var z7={r:0,b:0,g:0},F6=new _5,FK=new X8;function EK(J,Z,Q,$,W,Y,K){let X=new P0(0),H=Y===!0?0:1,q,G,V=null,U=0,F=null;function N(M){let O=M.isScene===!0?M.background:null;if(O&&O.isTexture)O=(M.backgroundBlurriness>0?Q:Z).get(O);return O}function R(M){let O=!1,L=N(M);if(L===null)E(X,H);else if(L&&L.isColor)E(L,1),O=!0;let A=J.xr.getEnvironmentBlendMode();if(A==="additive")$.buffers.color.setClear(0,0,0,1,K);else if(A==="alpha-blend")$.buffers.color.setClear(0,0,0,0,K);if(J.autoClear||O)$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function D(M,O){let L=N(O);if(L&&(L.isCubeTexture||L.mapping===306)){if(G===void 0)G=new H0(new p8(1,1,1),new _8({name:"BackgroundCubeMaterial",uniforms:a6(z5.backgroundCube.uniforms),vertexShader:z5.backgroundCube.vertexShader,fragmentShader:z5.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),G.geometry.deleteAttribute("uv"),G.onBeforeRender=function(A,k,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(G.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(G);if(F6.copy(O.backgroundRotation),F6.x*=-1,F6.y*=-1,F6.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1)F6.y*=-1,F6.z*=-1;if(G.material.uniforms.envMap.value=L,G.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,G.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,G.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,G.material.uniforms.backgroundRotation.value.setFromMatrix4(FK.makeRotationFromEuler(F6)),G.material.toneMapped=J8.getTransfer(L.colorSpace)!=="srgb",V!==L||U!==L.version||F!==J.toneMapping)G.material.needsUpdate=!0,V=L,U=L.version,F=J.toneMapping;G.layers.enableAll(),M.unshift(G,G.geometry,G.material,0,0,null)}else if(L&&L.isTexture){if(q===void 0)q=new H0(new h5(2,2),new _8({name:"BackgroundMaterial",uniforms:a6(z5.background.uniforms),vertexShader:z5.background.vertexShader,fragmentShader:z5.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),Object.defineProperty(q.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(q);if(q.material.uniforms.t2D.value=L,q.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,q.material.toneMapped=J8.getTransfer(L.colorSpace)!=="srgb",L.matrixAutoUpdate===!0)L.updateMatrix();if(q.material.uniforms.uvTransform.value.copy(L.matrix),V!==L||U!==L.version||F!==J.toneMapping)q.material.needsUpdate=!0,V=L,U=L.version,F=J.toneMapping;q.layers.enableAll(),M.unshift(q,q.geometry,q.material,0,0,null)}}function E(M,O){M.getRGB(z7,C$(J)),$.buffers.color.setClear(z7.r,z7.g,z7.b,O,K)}return{getClearColor:function(){return X},setClearColor:function(M,O=1){X.set(M),H=O,E(X,H)},getClearAlpha:function(){return H},setClearAlpha:function(M){H=M,E(X,H)},render:R,addToRenderList:D}}function DK(J,Z){let Q=J.getParameter(J.MAX_VERTEX_ATTRIBS),$={},W=U(null),Y=W,K=!1;function X(_,v,x,h,p){let n=!1,m=V(h,x,v);if(Y!==m)Y=m,q(Y.object);if(n=F(_,h,x,p),n)N(_,h,x,p);if(p!==null)Z.update(p,J.ELEMENT_ARRAY_BUFFER);if(n||K){if(K=!1,L(_,v,x,h),p!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(p).buffer)}}function H(){return J.createVertexArray()}function q(_){return J.bindVertexArray(_)}function G(_){return J.deleteVertexArray(_)}function V(_,v,x){let h=x.wireframe===!0,p=$[_.id];if(p===void 0)p={},$[_.id]=p;let n=p[v.id];if(n===void 0)n={},p[v.id]=n;let m=n[h];if(m===void 0)m=U(H()),n[h]=m;return m}function U(_){let v=[],x=[],h=[];for(let p=0;p<Q;p++)v[p]=0,x[p]=0,h[p]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:h,object:_,attributes:{},index:null}}function F(_,v,x,h){let p=Y.attributes,n=v.attributes,m=0,r=x.getAttributes();for(let l in r)if(r[l].location>=0){let D0=p[l],f0=n[l];if(f0===void 0){if(l==="instanceMatrix"&&_.instanceMatrix)f0=_.instanceMatrix;if(l==="instanceColor"&&_.instanceColor)f0=_.instanceColor}if(D0===void 0)return!0;if(D0.attribute!==f0)return!0;if(f0&&D0.data!==f0.data)return!0;m++}if(Y.attributesNum!==m)return!0;if(Y.index!==h)return!0;return!1}function N(_,v,x,h){let p={},n=v.attributes,m=0,r=x.getAttributes();for(let l in r)if(r[l].location>=0){let D0=n[l];if(D0===void 0){if(l==="instanceMatrix"&&_.instanceMatrix)D0=_.instanceMatrix;if(l==="instanceColor"&&_.instanceColor)D0=_.instanceColor}let f0={};if(f0.attribute=D0,D0&&D0.data)f0.data=D0.data;p[l]=f0,m++}Y.attributes=p,Y.attributesNum=m,Y.index=h}function R(){let _=Y.newAttributes;for(let v=0,x=_.length;v<x;v++)_[v]=0}function D(_){E(_,0)}function E(_,v){let{newAttributes:x,enabledAttributes:h,attributeDivisors:p}=Y;if(x[_]=1,h[_]===0)J.enableVertexAttribArray(_),h[_]=1;if(p[_]!==v)J.vertexAttribDivisor(_,v),p[_]=v}function M(){let{newAttributes:_,enabledAttributes:v}=Y;for(let x=0,h=v.length;x<h;x++)if(v[x]!==_[x])J.disableVertexAttribArray(x),v[x]=0}function O(_,v,x,h,p,n,m){if(m===!0)J.vertexAttribIPointer(_,v,x,p,n);else J.vertexAttribPointer(_,v,x,h,p,n)}function L(_,v,x,h){R();let p=h.attributes,n=x.getAttributes(),m=v.defaultAttributeValues;for(let r in n){let l=n[r];if(l.location>=0){let E0=p[r];if(E0===void 0){if(r==="instanceMatrix"&&_.instanceMatrix)E0=_.instanceMatrix;if(r==="instanceColor"&&_.instanceColor)E0=_.instanceColor}if(E0!==void 0){let{normalized:D0,itemSize:f0}=E0,d0=Z.get(E0);if(d0===void 0)continue;let{buffer:a,type:X0,bytesPerElement:c}=d0,$0=X0===J.INT||X0===J.UNSIGNED_INT||E0.gpuType===1013;if(E0.isInterleavedBufferAttribute){let d=E0.data,K0=d.stride,W0=E0.offset;if(d.isInstancedInterleavedBuffer){for(let w0=0;w0<l.locationSize;w0++)E(l.location+w0,d.meshPerAttribute);if(_.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=d.meshPerAttribute*d.count}else for(let w0=0;w0<l.locationSize;w0++)D(l.location+w0);J.bindBuffer(J.ARRAY_BUFFER,a);for(let w0=0;w0<l.locationSize;w0++)O(l.location+w0,f0/l.locationSize,X0,D0,K0*c,(W0+f0/l.locationSize*w0)*c,$0)}else{if(E0.isInstancedBufferAttribute){for(let d=0;d<l.locationSize;d++)E(l.location+d,E0.meshPerAttribute);if(_.isInstancedMesh!==!0&&h._maxInstanceCount===void 0)h._maxInstanceCount=E0.meshPerAttribute*E0.count}else for(let d=0;d<l.locationSize;d++)D(l.location+d);J.bindBuffer(J.ARRAY_BUFFER,a);for(let d=0;d<l.locationSize;d++)O(l.location+d,f0/l.locationSize,X0,D0,f0*c,f0/l.locationSize*d*c,$0)}}else if(m!==void 0){let D0=m[r];if(D0!==void 0)switch(D0.length){case 2:J.vertexAttrib2fv(l.location,D0);break;case 3:J.vertexAttrib3fv(l.location,D0);break;case 4:J.vertexAttrib4fv(l.location,D0);break;default:J.vertexAttrib1fv(l.location,D0)}}}}M()}function A(){S();for(let _ in $){let v=$[_];for(let x in v){let h=v[x];for(let p in h)G(h[p].object),delete h[p];delete v[x]}delete $[_]}}function k(_){if($[_.id]===void 0)return;let v=$[_.id];for(let x in v){let h=v[x];for(let p in h)G(h[p].object),delete h[p];delete v[x]}delete $[_.id]}function B(_){for(let v in $){let x=$[v];if(x[_.id]===void 0)continue;let h=x[_.id];for(let p in h)G(h[p].object),delete h[p];delete x[_.id]}}function S(){if(z(),K=!0,Y===W)return;Y=W,q(Y.object)}function z(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:X,reset:S,resetDefaultState:z,dispose:A,releaseStatesOfGeometry:k,releaseStatesOfProgram:B,initAttributes:R,enableAttribute:D,disableUnusedAttributes:M}}function NK(J,Z,Q){let $;function W(q){$=q}function Y(q,G){J.drawArrays($,q,G),Q.update(G,$,1)}function K(q,G,V){if(V===0)return;J.drawArraysInstanced($,q,G,V),Q.update(G,$,V)}function X(q,G,V){if(V===0)return;Z.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,q,0,G,0,V);let F=0;for(let N=0;N<V;N++)F+=G[N];Q.update(F,$,1)}function H(q,G,V,U){if(V===0)return;let F=Z.get("WEBGL_multi_draw");if(F===null)for(let N=0;N<q.length;N++)K(q[N],G[N],U[N]);else{F.multiDrawArraysInstancedWEBGL($,q,0,G,0,U,0,V);let N=0;for(let R=0;R<V;R++)N+=G[R]*U[R];Q.update(N,$,1)}}this.setMode=W,this.render=Y,this.renderInstances=K,this.renderMultiDraw=X,this.renderMultiDrawInstances=H}function OK(J,Z,Q,$){let W;function Y(){if(W!==void 0)return W;if(Z.has("EXT_texture_filter_anisotropic")===!0){let B=Z.get("EXT_texture_filter_anisotropic");W=J.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function K(B){if(B!==1023&&$.convert(B)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function X(B){let S=B===1016&&(Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float"));if(B!==1009&&$.convert(B)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==1015&&!S)return!1;return!0}function H(B){if(B==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";B="mediump"}if(B==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let q=Q.precision!==void 0?Q.precision:"highp",G=H(q);if(G!==q)console.warn("THREE.WebGLRenderer:",q,"not supported, using",G,"instead."),q=G;let V=Q.logarithmicDepthBuffer===!0,U=Q.reverseDepthBuffer===!0&&Z.has("EXT_clip_control"),F=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),N=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_TEXTURE_SIZE),D=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),E=J.getParameter(J.MAX_VERTEX_ATTRIBS),M=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),O=J.getParameter(J.MAX_VARYING_VECTORS),L=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),A=N>0,k=J.getParameter(J.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Y,getMaxPrecision:H,textureFormatReadable:K,textureTypeReadable:X,precision:q,logarithmicDepthBuffer:V,reverseDepthBuffer:U,maxTextures:F,maxVertexTextures:N,maxTextureSize:R,maxCubemapSize:D,maxAttributes:E,maxVertexUniforms:M,maxVaryings:O,maxFragmentUniforms:L,vertexTextures:A,maxSamples:k}}function RK(J){let Z=this,Q=null,$=0,W=!1,Y=!1,K=new t5,X=new s0,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(V,U){let F=V.length!==0||U||$!==0||W;return W=U,$=V.length,F},this.beginShadows=function(){Y=!0,G(null)},this.endShadows=function(){Y=!1},this.setGlobalState=function(V,U){Q=G(V,U,0)},this.setState=function(V,U,F){let{clippingPlanes:N,clipIntersection:R,clipShadows:D}=V,E=J.get(V);if(!W||N===null||N.length===0||Y&&!D)if(Y)G(null);else q();else{let M=Y?0:$,O=M*4,L=E.clippingState||null;H.value=L,L=G(N,U,O,F);for(let A=0;A!==O;++A)L[A]=Q[A];E.clippingState=L,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=M}};function q(){if(H.value!==Q)H.value=Q,H.needsUpdate=$>0;Z.numPlanes=$,Z.numIntersection=0}function G(V,U,F,N){let R=V!==null?V.length:0,D=null;if(R!==0){if(D=H.value,N!==!0||D===null){let E=F+R*4,M=U.matrixWorldInverse;if(X.getNormalMatrix(M),D===null||D.length<E)D=new Float32Array(E);for(let O=0,L=F;O!==R;++O,L+=4)K.copy(V[O]).applyMatrix4(M,X),K.normal.toArray(D,L),D[L+3]=K.constant}H.value=D,H.needsUpdate=!0}return Z.numPlanes=R,Z.numIntersection=0,D}}function MK(J){let Z=new WeakMap;function Q(K,X){if(X===303)K.mapping=301;else if(X===304)K.mapping=302;return K}function $(K){if(K&&K.isTexture){let X=K.mapping;if(X===303||X===304)if(Z.has(K)){let H=Z.get(K).texture;return Q(H,K.mapping)}else{let H=K.image;if(H&&H.height>0){let q=new P$(H.height);return q.fromEquirectangularTexture(J,K),Z.set(K,q),K.addEventListener("dispose",W),Q(q.texture,K.mapping)}else return null}}return K}function W(K){let X=K.target;X.removeEventListener("dispose",W);let H=Z.get(X);if(H!==void 0)Z.delete(X),H.dispose()}function Y(){Z=new WeakMap}return{get:$,dispose:Y}}class b9 extends YZ{constructor(J=-1,Z=1,Q=1,$=-1,W=0.1,Y=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Z,this.top=Q,this.bottom=$,this.near=W,this.far=Y,this.updateProjectionMatrix()}copy(J,Z){return super.copy(J,Z),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Z,Q,$,W,Y){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Z,this.view.offsetX=Q,this.view.offsetY=$,this.view.width=W,this.view.height=Y,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Z=(this.top-this.bottom)/(2*this.zoom),Q=(this.right+this.left)/2,$=(this.top+this.bottom)/2,W=Q-J,Y=Q+J,K=$+Z,X=$-Z;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,Y=W+H*this.view.width,K-=q*this.view.offsetY,X=K-q*this.view.height}this.projectionMatrix.makeOrthographic(W,Y,K,X,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Z=super.toJSON(J);if(Z.object.zoom=this.zoom,Z.object.left=this.left,Z.object.right=this.right,Z.object.top=this.top,Z.object.bottom=this.bottom,Z.object.near=this.near,Z.object.far=this.far,this.view!==null)Z.object.view=Object.assign({},this.view);return Z}}var s6=4,zQ=[0.125,0.215,0.35,0.446,0.526,0.582],N6=20,fJ=new b9,BQ=new P0,yJ=null,xJ=0,hJ=0,bJ=!1,D6=(1+Math.sqrt(5))/2,u6=1/D6,_Q=[new w(-D6,u6,0),new w(D6,u6,0),new w(-u6,0,D6),new w(u6,0,D6),new w(0,D6,-u6),new w(0,D6,u6),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class j9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,Z=0,Q=0.1,$=100){yJ=this._renderer.getRenderTarget(),xJ=this._renderer.getActiveCubeFace(),hJ=this._renderer.getActiveMipmapLevel(),bJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Q,$,W),Z>0)this._blur(W,0,0,Z);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,Z=null){return this._fromTexture(J,Z)}fromCubemap(J,Z=null){return this._fromTexture(J,Z)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=kQ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=CQ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(yJ,xJ,hJ),this._renderer.xr.enabled=bJ,J.scissorTest=!1,B7(J,0,0,J.width,J.height)}_fromTexture(J,Z){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);yJ=this._renderer.getRenderTarget(),xJ=this._renderer.getActiveCubeFace(),hJ=this._renderer.getActiveMipmapLevel(),bJ=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Q=Z||this._allocateTargets();return this._textureToCubeUV(J,Q),this._applyPMREM(Q),this._cleanup(Q),Q}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),Z=4*this._cubeSize,Q={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},$=LQ(J,Z,Q);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==Z){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=LQ(J,Z,Q);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zK(W)),this._blurMaterial=BK(W,J,Z)}return $}_compileMaterial(J){let Z=new H0(this._lodPlanes[0],J);this._renderer.compile(Z,fJ)}_sceneToCubeUV(J,Z,Q,$){let K=new d8(90,1,Z,Q),X=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],q=this._renderer,G=q.autoClear,V=q.toneMapping;q.getClearColor(BQ),q.toneMapping=0,q.autoClear=!1;let U=new r8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new H0(new p8,U),N=!1,R=J.background;if(R){if(R.isColor)U.color.copy(R),J.background=null,N=!0}else U.color.copy(BQ),N=!0;for(let D=0;D<6;D++){let E=D%3;if(E===0)K.up.set(0,X[D],0),K.lookAt(H[D],0,0);else if(E===1)K.up.set(0,0,X[D]),K.lookAt(0,H[D],0);else K.up.set(0,X[D],0),K.lookAt(0,0,H[D]);let M=this._cubeSize;if(B7($,E*M,D>2?M:0,M,M),q.setRenderTarget($),N)q.render(F,K);q.render(J,K)}F.geometry.dispose(),F.material.dispose(),q.toneMapping=V,q.autoClear=G,J.background=R}_textureToCubeUV(J,Z){let Q=this._renderer,$=J.mapping===301||J.mapping===302;if($){if(this._cubemapMaterial===null)this._cubemapMaterial=kQ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=CQ();let W=$?this._cubemapMaterial:this._equirectMaterial,Y=new H0(this._lodPlanes[0],W),K=W.uniforms;K.envMap.value=J;let X=this._cubeSize;B7(Z,0,0,3*X,2*X),Q.setRenderTarget(Z),Q.render(Y,fJ)}_applyPMREM(J){let Z=this._renderer,Q=Z.autoClear;Z.autoClear=!1;let $=this._lodPlanes.length;for(let W=1;W<$;W++){let Y=Math.sqrt(this._sigmas[W]*this._sigmas[W]-this._sigmas[W-1]*this._sigmas[W-1]),K=_Q[($-W-1)%_Q.length];this._blur(J,W-1,W,Y,K)}Z.autoClear=Q}_blur(J,Z,Q,$,W){let Y=this._pingPongRenderTarget;this._halfBlur(J,Y,Z,Q,$,"latitudinal",W),this._halfBlur(Y,J,Q,Q,$,"longitudinal",W)}_halfBlur(J,Z,Q,$,W,Y,K){let X=this._renderer,H=this._blurMaterial;if(Y!=="latitudinal"&&Y!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let q=3,G=new H0(this._lodPlanes[$],H),V=H.uniforms,U=this._sizeLods[Q]-1,F=isFinite(W)?Math.PI/(2*U):2*Math.PI/(2*N6-1),N=W/F,R=isFinite(W)?1+Math.floor(q*N):N6;if(R>N6)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${R} samples when the maximum is set to ${N6}`);let D=[],E=0;for(let k=0;k<N6;++k){let B=k/N,S=Math.exp(-B*B/2);if(D.push(S),k===0)E+=S;else if(k<R)E+=2*S}for(let k=0;k<D.length;k++)D[k]=D[k]/E;if(V.envMap.value=J.texture,V.samples.value=R,V.weights.value=D,V.latitudinal.value=Y==="latitudinal",K)V.poleAxis.value=K;let{_lodMax:M}=this;V.dTheta.value=F,V.mipInt.value=M-Q;let O=this._sizeLods[$],L=3*O*($>M-s6?$-M+s6:0),A=4*(this._cubeSize-O);B7(Z,L,A,3*O,2*O),X.setRenderTarget(Z),X.render(G,fJ)}}function zK(J){let Z=[],Q=[],$=[],W=J,Y=J-s6+1+zQ.length;for(let K=0;K<Y;K++){let X=Math.pow(2,W);Q.push(X);let H=1/X;if(K>J-s6)H=zQ[K-J+s6-1];else if(K===0)H=0;$.push(H);let q=1/(X-2),G=-q,V=1+q,U=[G,G,V,G,V,V,G,G,V,V,G,V],F=6,N=6,R=3,D=2,E=1,M=new Float32Array(R*N*F),O=new Float32Array(D*N*F),L=new Float32Array(E*N*F);for(let k=0;k<F;k++){let B=k%3*2/3-1,S=k>2?0:-1,z=[B,S,0,B+0.6666666666666666,S,0,B+0.6666666666666666,S+1,0,B,S,0,B+0.6666666666666666,S+1,0,B,S+1,0];M.set(z,R*N*k),O.set(U,D*N*k);let _=[k,k,k,k,k,k];L.set(_,E*N*k)}let A=new U8;if(A.setAttribute("position",new O8(M,R)),A.setAttribute("uv",new O8(O,D)),A.setAttribute("faceIndex",new O8(L,E)),Z.push(A),W>s6)W--}return{lodPlanes:Z,sizeLods:Q,sigmas:$}}function LQ(J,Z,Q){let $=new b8(J,Z,Q);return $.texture.mapping=306,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function B7(J,Z,Q,$,W){J.viewport.set(Z,Q,$,W),J.scissor.set(Z,Q,$,W)}function BK(J,Z,Q){let $=new Float32Array(N6),W=new w(0,1,0);return new _8({name:"SphericalGaussianBlur",defines:{n:N6,CUBEUV_TEXEL_WIDTH:1/Z,CUBEUV_TEXEL_HEIGHT:1/Q,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:XZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function CQ(){return new _8({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:XZ(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function kQ(){return new _8({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:XZ(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function XZ(){return`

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
	`}function _K(J){let Z=new WeakMap,Q=null;function $(X){if(X&&X.isTexture){let H=X.mapping,q=H===303||H===304,G=H===301||H===302;if(q||G){let V=Z.get(X),U=V!==void 0?V.texture.pmremVersion:0;if(X.isRenderTargetTexture&&X.pmremVersion!==U){if(Q===null)Q=new j9(J);return V=q?Q.fromEquirectangular(X,V):Q.fromCubemap(X,V),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),V.texture}else if(V!==void 0)return V.texture;else{let F=X.image;if(q&&F&&F.height>0||G&&F&&W(F)){if(Q===null)Q=new j9(J);return V=q?Q.fromEquirectangular(X):Q.fromCubemap(X),V.texture.pmremVersion=X.pmremVersion,Z.set(X,V),X.addEventListener("dispose",Y),V.texture}else return null}}}return X}function W(X){let H=0,q=6;for(let G=0;G<q;G++)if(X[G]!==void 0)H++;return H===q}function Y(X){let H=X.target;H.removeEventListener("dispose",Y);let q=Z.get(H);if(q!==void 0)Z.delete(H),q.dispose()}function K(){if(Z=new WeakMap,Q!==null)Q.dispose(),Q=null}return{get:$,dispose:K}}function LK(J){let Z={};function Q($){if(Z[$]!==void 0)return Z[$];let W;switch($){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension($)}return Z[$]=W,W}return{has:function($){return Q($)!==null},init:function(){Q("EXT_color_buffer_float"),Q("WEBGL_clip_cull_distance"),Q("OES_texture_float_linear"),Q("EXT_color_buffer_half_float"),Q("WEBGL_multisampled_render_to_texture"),Q("WEBGL_render_shared_exponent")},get:function($){let W=Q($);if(W===null)C9("THREE.WebGLRenderer: "+$+" extension not supported.");return W}}}function CK(J,Z,Q,$){let W={},Y=new WeakMap;function K(V){let U=V.target;if(U.index!==null)Z.remove(U.index);for(let N in U.attributes)Z.remove(U.attributes[N]);for(let N in U.morphAttributes){let R=U.morphAttributes[N];for(let D=0,E=R.length;D<E;D++)Z.remove(R[D])}U.removeEventListener("dispose",K),delete W[U.id];let F=Y.get(U);if(F)Z.remove(F),Y.delete(U);if($.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0)delete U._maxInstanceCount;Q.memory.geometries--}function X(V,U){if(W[U.id]===!0)return U;return U.addEventListener("dispose",K),W[U.id]=!0,Q.memory.geometries++,U}function H(V){let U=V.attributes;for(let N in U)Z.update(U[N],J.ARRAY_BUFFER);let F=V.morphAttributes;for(let N in F){let R=F[N];for(let D=0,E=R.length;D<E;D++)Z.update(R[D],J.ARRAY_BUFFER)}}function q(V){let U=[],F=V.index,N=V.attributes.position,R=0;if(F!==null){let M=F.array;R=F.version;for(let O=0,L=M.length;O<L;O+=3){let A=M[O+0],k=M[O+1],B=M[O+2];U.push(A,k,k,B,B,A)}}else if(N!==void 0){let M=N.array;R=N.version;for(let O=0,L=M.length/3-1;O<L;O+=3){let A=O+0,k=O+1,B=O+2;U.push(A,k,k,B,B,A)}}else return;let D=new((M$(U))?WZ:$Z)(U,1);D.version=R;let E=Y.get(V);if(E)Z.remove(E);Y.set(V,D)}function G(V){let U=Y.get(V);if(U){let F=V.index;if(F!==null){if(U.version<F.version)q(V)}}else q(V);return Y.get(V)}return{get:X,update:H,getWireframeAttribute:G}}function kK(J,Z,Q){let $;function W(U){$=U}let Y,K;function X(U){Y=U.type,K=U.bytesPerElement}function H(U,F){J.drawElements($,F,Y,U*K),Q.update(F,$,1)}function q(U,F,N){if(N===0)return;J.drawElementsInstanced($,F,Y,U*K,N),Q.update(F,$,N)}function G(U,F,N){if(N===0)return;Z.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,F,0,Y,U,0,N);let D=0;for(let E=0;E<N;E++)D+=F[E];Q.update(D,$,1)}function V(U,F,N,R){if(N===0)return;let D=Z.get("WEBGL_multi_draw");if(D===null)for(let E=0;E<U.length;E++)q(U[E]/K,F[E],R[E]);else{D.multiDrawElementsInstancedWEBGL($,F,0,Y,U,0,R,0,N);let E=0;for(let M=0;M<N;M++)E+=F[M]*R[M];Q.update(E,$,1)}}this.setMode=W,this.setIndex=X,this.render=H,this.renderInstances=q,this.renderMultiDraw=G,this.renderMultiDrawInstances=V}function PK(J){let Z={geometries:0,textures:0},Q={frame:0,calls:0,triangles:0,points:0,lines:0};function $(Y,K,X){switch(Q.calls++,K){case J.TRIANGLES:Q.triangles+=X*(Y/3);break;case J.LINES:Q.lines+=X*(Y/2);break;case J.LINE_STRIP:Q.lines+=X*(Y-1);break;case J.LINE_LOOP:Q.lines+=X*Y;break;case J.POINTS:Q.points+=X*Y;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",K);break}}function W(){Q.calls=0,Q.triangles=0,Q.points=0,Q.lines=0}return{memory:Z,render:Q,programs:null,autoReset:!0,reset:W,update:$}}function AK(J,Z,Q){let $=new WeakMap,W=new G8;function Y(K,X,H){let q=K.morphTargetInfluences,G=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,V=G!==void 0?G.length:0,U=$.get(X);if(U===void 0||U.count!==V){let z=function(){B.dispose(),$.delete(X),X.removeEventListener("dispose",z)};if(U!==void 0)U.texture.dispose();let F=X.morphAttributes.position!==void 0,N=X.morphAttributes.normal!==void 0,R=X.morphAttributes.color!==void 0,D=X.morphAttributes.position||[],E=X.morphAttributes.normal||[],M=X.morphAttributes.color||[],O=0;if(F===!0)O=1;if(N===!0)O=2;if(R===!0)O=3;let L=X.attributes.position.count*O,A=1;if(L>Z.maxTextureSize)A=Math.ceil(L/Z.maxTextureSize),L=Z.maxTextureSize;let k=new Float32Array(L*A*4*V),B=new ZZ(k,L,A,V);B.type=1015,B.needsUpdate=!0;let S=O*4;for(let _=0;_<V;_++){let v=D[_],x=E[_],h=M[_],p=L*A*4*_;for(let n=0;n<v.count;n++){let m=n*S;if(F===!0)W.fromBufferAttribute(v,n),k[p+m+0]=W.x,k[p+m+1]=W.y,k[p+m+2]=W.z,k[p+m+3]=0;if(N===!0)W.fromBufferAttribute(x,n),k[p+m+4]=W.x,k[p+m+5]=W.y,k[p+m+6]=W.z,k[p+m+7]=0;if(R===!0)W.fromBufferAttribute(h,n),k[p+m+8]=W.x,k[p+m+9]=W.y,k[p+m+10]=W.z,k[p+m+11]=h.itemSize===4?W.w:1}}U={count:V,texture:B,size:new o(L,A)},$.set(X,U),X.addEventListener("dispose",z)}if(K.isInstancedMesh===!0&&K.morphTexture!==null)H.getUniforms().setValue(J,"morphTexture",K.morphTexture,Q);else{let F=0;for(let R=0;R<q.length;R++)F+=q[R];let N=X.morphTargetsRelative?1:1-F;H.getUniforms().setValue(J,"morphTargetBaseInfluence",N),H.getUniforms().setValue(J,"morphTargetInfluences",q)}H.getUniforms().setValue(J,"morphTargetsTexture",U.texture,Q),H.getUniforms().setValue(J,"morphTargetsTextureSize",U.size)}return{update:Y}}function wK(J,Z,Q,$){let W=new WeakMap;function Y(H){let q=$.render.frame,G=H.geometry,V=Z.get(H,G);if(W.get(V)!==q)Z.update(V),W.set(V,q);if(H.isInstancedMesh){if(H.hasEventListener("dispose",X)===!1)H.addEventListener("dispose",X);if(W.get(H)!==q){if(Q.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Q.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,q)}}if(H.isSkinnedMesh){let U=H.skeleton;if(W.get(U)!==q)U.update(),W.set(U,q)}return V}function K(){W=new WeakMap}function X(H){let q=H.target;if(q.removeEventListener("dispose",X),Q.remove(q.instanceMatrix),q.instanceColor!==null)Q.remove(q.instanceColor)}return{update:Y,dispose:K}}class HZ extends h8{constructor(J,Z,Q,$,W,Y,K,X,H,q=1026){if(q!==1026&&q!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Q===void 0&&q===1026)Q=1014;if(Q===void 0&&q===1027)Q=1020;super(null,$,W,Y,K,X,q,Q,H);this.isDepthTexture=!0,this.image={width:J,height:Z},this.magFilter=K!==void 0?K:1003,this.minFilter=X!==void 0?X:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let Z=super.toJSON(J);if(this.compareFunction!==null)Z.compareFunction=this.compareFunction;return Z}}var w$=new h8,PQ=new HZ(1,1),I$=new ZZ,T$=new _$,S$=new KZ,AQ=[],wQ=[],IQ=new Float32Array(16),TQ=new Float32Array(9),SQ=new Float32Array(4);function r6(J,Z,Q){let $=J[0];if($<=0||$>0)return J;let W=Z*Q,Y=AQ[W];if(Y===void 0)Y=new Float32Array(W),AQ[W]=Y;if(Z!==0){$.toArray(Y,0);for(let K=1,X=0;K!==Z;++K)X+=Q,J[K].toArray(Y,X)}return Y}function P8(J,Z){if(J.length!==Z.length)return!1;for(let Q=0,$=J.length;Q<$;Q++)if(J[Q]!==Z[Q])return!1;return!0}function A8(J,Z){for(let Q=0,$=Z.length;Q<$;Q++)J[Q]=Z[Q]}function n7(J,Z){let Q=wQ[Z];if(Q===void 0)Q=new Int32Array(Z),wQ[Z]=Q;for(let $=0;$!==Z;++$)Q[$]=J.allocateTextureUnit();return Q}function IK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1f(this.addr,Z),Q[0]=Z}function TK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2f(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(P8(Q,Z))return;J.uniform2fv(this.addr,Z),A8(Q,Z)}}function SK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3f(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else if(Z.r!==void 0){if(Q[0]!==Z.r||Q[1]!==Z.g||Q[2]!==Z.b)J.uniform3f(this.addr,Z.r,Z.g,Z.b),Q[0]=Z.r,Q[1]=Z.g,Q[2]=Z.b}else{if(P8(Q,Z))return;J.uniform3fv(this.addr,Z),A8(Q,Z)}}function vK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4f(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(P8(Q,Z))return;J.uniform4fv(this.addr,Z),A8(Q,Z)}}function jK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(P8(Q,Z))return;J.uniformMatrix2fv(this.addr,!1,Z),A8(Q,Z)}else{if(P8(Q,$))return;SQ.set($),J.uniformMatrix2fv(this.addr,!1,SQ),A8(Q,$)}}function fK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(P8(Q,Z))return;J.uniformMatrix3fv(this.addr,!1,Z),A8(Q,Z)}else{if(P8(Q,$))return;TQ.set($),J.uniformMatrix3fv(this.addr,!1,TQ),A8(Q,$)}}function yK(J,Z){let Q=this.cache,$=Z.elements;if($===void 0){if(P8(Q,Z))return;J.uniformMatrix4fv(this.addr,!1,Z),A8(Q,Z)}else{if(P8(Q,$))return;IQ.set($),J.uniformMatrix4fv(this.addr,!1,IQ),A8(Q,$)}}function xK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1i(this.addr,Z),Q[0]=Z}function hK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2i(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(P8(Q,Z))return;J.uniform2iv(this.addr,Z),A8(Q,Z)}}function bK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3i(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(P8(Q,Z))return;J.uniform3iv(this.addr,Z),A8(Q,Z)}}function pK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4i(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(P8(Q,Z))return;J.uniform4iv(this.addr,Z),A8(Q,Z)}}function gK(J,Z){let Q=this.cache;if(Q[0]===Z)return;J.uniform1ui(this.addr,Z),Q[0]=Z}function uK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y)J.uniform2ui(this.addr,Z.x,Z.y),Q[0]=Z.x,Q[1]=Z.y}else{if(P8(Q,Z))return;J.uniform2uiv(this.addr,Z),A8(Q,Z)}}function mK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z)J.uniform3ui(this.addr,Z.x,Z.y,Z.z),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z}else{if(P8(Q,Z))return;J.uniform3uiv(this.addr,Z),A8(Q,Z)}}function lK(J,Z){let Q=this.cache;if(Z.x!==void 0){if(Q[0]!==Z.x||Q[1]!==Z.y||Q[2]!==Z.z||Q[3]!==Z.w)J.uniform4ui(this.addr,Z.x,Z.y,Z.z,Z.w),Q[0]=Z.x,Q[1]=Z.y,Q[2]=Z.z,Q[3]=Z.w}else{if(P8(Q,Z))return;J.uniform4uiv(this.addr,Z),A8(Q,Z)}}function dK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;let Y;if(this.type===J.SAMPLER_2D_SHADOW)PQ.compareFunction=515,Y=PQ;else Y=w$;Q.setTexture2D(Z||Y,W)}function cK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture3D(Z||T$,W)}function nK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTextureCube(Z||S$,W)}function sK(J,Z,Q){let $=this.cache,W=Q.allocateTextureUnit();if($[0]!==W)J.uniform1i(this.addr,W),$[0]=W;Q.setTexture2DArray(Z||I$,W)}function iK(J){switch(J){case 5126:return IK;case 35664:return TK;case 35665:return SK;case 35666:return vK;case 35674:return jK;case 35675:return fK;case 35676:return yK;case 5124:case 35670:return xK;case 35667:case 35671:return hK;case 35668:case 35672:return bK;case 35669:case 35673:return pK;case 5125:return gK;case 36294:return uK;case 36295:return mK;case 36296:return lK;case 35678:case 36198:case 36298:case 36306:case 35682:return dK;case 35679:case 36299:case 36307:return cK;case 35680:case 36300:case 36308:case 36293:return nK;case 36289:case 36303:case 36311:case 36292:return sK}}function oK(J,Z){J.uniform1fv(this.addr,Z)}function aK(J,Z){let Q=r6(Z,this.size,2);J.uniform2fv(this.addr,Q)}function rK(J,Z){let Q=r6(Z,this.size,3);J.uniform3fv(this.addr,Q)}function tK(J,Z){let Q=r6(Z,this.size,4);J.uniform4fv(this.addr,Q)}function eK(J,Z){let Q=r6(Z,this.size,4);J.uniformMatrix2fv(this.addr,!1,Q)}function JX(J,Z){let Q=r6(Z,this.size,9);J.uniformMatrix3fv(this.addr,!1,Q)}function ZX(J,Z){let Q=r6(Z,this.size,16);J.uniformMatrix4fv(this.addr,!1,Q)}function QX(J,Z){J.uniform1iv(this.addr,Z)}function $X(J,Z){J.uniform2iv(this.addr,Z)}function WX(J,Z){J.uniform3iv(this.addr,Z)}function YX(J,Z){J.uniform4iv(this.addr,Z)}function KX(J,Z){J.uniform1uiv(this.addr,Z)}function XX(J,Z){J.uniform2uiv(this.addr,Z)}function HX(J,Z){J.uniform3uiv(this.addr,Z)}function qX(J,Z){J.uniform4uiv(this.addr,Z)}function GX(J,Z,Q){let $=this.cache,W=Z.length,Y=n7(Q,W);if(!P8($,Y))J.uniform1iv(this.addr,Y),A8($,Y);for(let K=0;K!==W;++K)Q.setTexture2D(Z[K]||w$,Y[K])}function UX(J,Z,Q){let $=this.cache,W=Z.length,Y=n7(Q,W);if(!P8($,Y))J.uniform1iv(this.addr,Y),A8($,Y);for(let K=0;K!==W;++K)Q.setTexture3D(Z[K]||T$,Y[K])}function VX(J,Z,Q){let $=this.cache,W=Z.length,Y=n7(Q,W);if(!P8($,Y))J.uniform1iv(this.addr,Y),A8($,Y);for(let K=0;K!==W;++K)Q.setTextureCube(Z[K]||S$,Y[K])}function FX(J,Z,Q){let $=this.cache,W=Z.length,Y=n7(Q,W);if(!P8($,Y))J.uniform1iv(this.addr,Y),A8($,Y);for(let K=0;K!==W;++K)Q.setTexture2DArray(Z[K]||I$,Y[K])}function EX(J){switch(J){case 5126:return oK;case 35664:return aK;case 35665:return rK;case 35666:return tK;case 35674:return eK;case 35675:return JX;case 35676:return ZX;case 5124:case 35670:return QX;case 35667:case 35671:return $X;case 35668:case 35672:return WX;case 35669:case 35673:return YX;case 5125:return KX;case 36294:return XX;case 36295:return HX;case 36296:return qX;case 35678:case 36198:case 36298:case 36306:case 35682:return GX;case 35679:case 36299:case 36307:return UX;case 35680:case 36300:case 36308:case 36293:return VX;case 36289:case 36303:case 36311:case 36292:return FX}}class v${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.setValue=iK(Z.type)}}class j${constructor(J,Z,Q){this.id=J,this.addr=Q,this.cache=[],this.type=Z.type,this.size=Z.size,this.setValue=EX(Z.type)}}class f${constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Z,Q){let $=this.seq;for(let W=0,Y=$.length;W!==Y;++W){let K=$[W];K.setValue(J,Z[K.id],Q)}}}var pJ=/(\w+)(\])?(\[|\.)?/g;function vQ(J,Z){J.seq.push(Z),J.map[Z.id]=Z}function DX(J,Z,Q){let $=J.name,W=$.length;pJ.lastIndex=0;while(!0){let Y=pJ.exec($),K=pJ.lastIndex,X=Y[1],H=Y[2]==="]",q=Y[3];if(H)X=X|0;if(q===void 0||q==="["&&K+2===W){vQ(Q,q===void 0?new v$(X,J,Z):new j$(X,J,Z));break}else{let V=Q.map[X];if(V===void 0)V=new f$(X),vQ(Q,V);Q=V}}}class w9{constructor(J,Z){this.seq=[],this.map={};let Q=J.getProgramParameter(Z,J.ACTIVE_UNIFORMS);for(let $=0;$<Q;++$){let W=J.getActiveUniform(Z,$),Y=J.getUniformLocation(Z,W.name);DX(W,Y,this)}}setValue(J,Z,Q,$){let W=this.map[Z];if(W!==void 0)W.setValue(J,Q,$)}setOptional(J,Z,Q){let $=Z[Q];if($!==void 0)this.setValue(J,Q,$)}static upload(J,Z,Q,$){for(let W=0,Y=Z.length;W!==Y;++W){let K=Z[W],X=Q[K.id];if(X.needsUpdate!==!1)K.setValue(J,X.value,$)}}static seqWithValue(J,Z){let Q=[];for(let $=0,W=J.length;$!==W;++$){let Y=J[$];if(Y.id in Z)Q.push(Y)}return Q}}function jQ(J,Z,Q){let $=J.createShader(Z);return J.shaderSource($,Q),J.compileShader($),$}var NX=37297,OX=0;function RX(J,Z){let Q=J.split(`
`),$=[],W=Math.max(Z-6,0),Y=Math.min(Z+6,Q.length);for(let K=W;K<Y;K++){let X=K+1;$.push(`${X===Z?">":" "} ${X}: ${Q[K]}`)}return $.join(`
`)}var fQ=new s0;function MX(J){J8._getMatrix(fQ,J8.workingColorSpace,J);let Z=`mat3( ${fQ.elements.map((Q)=>Q.toFixed(4))} )`;switch(J8.getTransfer(J)){case"linear":return[Z,"LinearTransferOETF"];case"srgb":return[Z,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",J),[Z,"LinearTransferOETF"]}}function yQ(J,Z,Q){let $=J.getShaderParameter(Z,J.COMPILE_STATUS),W=J.getShaderInfoLog(Z).trim();if($&&W==="")return"";let Y=/ERROR: 0:(\d+)/.exec(W);if(Y){let K=parseInt(Y[1]);return Q.toUpperCase()+`

`+W+`

`+RX(J.getShaderSource(Z),K)}else return W}function zX(J,Z){let Q=MX(Z);return[`vec4 ${J}( vec4 value ) {`,`	return ${Q[1]}( vec4( value.rgb * ${Q[0]}, value.a ) );`,"}"].join(`
`)}function BX(J,Z){let Q;switch(Z){case 1:Q="Linear";break;case 2:Q="Reinhard";break;case 3:Q="Cineon";break;case 4:Q="ACESFilmic";break;case 6:Q="AgX";break;case 7:Q="Neutral";break;case 5:Q="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Z),Q="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Q+"ToneMapping( color ); }"}var _7=new w;function _X(){J8.getLuminanceCoefficients(_7);let J=_7.x.toFixed(4),Z=_7.y.toFixed(4),Q=_7.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Z}, ${Q} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function LX(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(k9).join(`
`)}function CX(J){let Z=[];for(let Q in J){let $=J[Q];if($===!1)continue;Z.push("#define "+Q+" "+$)}return Z.join(`
`)}function kX(J,Z){let Q={},$=J.getProgramParameter(Z,J.ACTIVE_ATTRIBUTES);for(let W=0;W<$;W++){let Y=J.getActiveAttrib(Z,W),K=Y.name,X=1;if(Y.type===J.FLOAT_MAT2)X=2;if(Y.type===J.FLOAT_MAT3)X=3;if(Y.type===J.FLOAT_MAT4)X=4;Q[K]={type:Y.type,location:J.getAttribLocation(Z,K),locationSize:X}}return Q}function k9(J){return J!==""}function xQ(J,Z){let Q=Z.numSpotLightShadows+Z.numSpotLightMaps-Z.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,Z.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Z.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Z.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Q).replace(/NUM_RECT_AREA_LIGHTS/g,Z.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Z.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Z.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Z.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Z.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Z.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Z.numPointLightShadows)}function hQ(J,Z){return J.replace(/NUM_CLIPPING_PLANES/g,Z.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Z.numClippingPlanes-Z.numClipIntersection)}var PX=/^[ \t]*#include +<([\w\d./]+)>/gm;function sJ(J){return J.replace(PX,wX)}var AX=new Map;function wX(J,Z){let Q=o0[Z];if(Q===void 0){let $=AX.get(Z);if($!==void 0)Q=o0[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Z,$);else throw Error("Can not resolve #include <"+Z+">")}return sJ(Q)}var IX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bQ(J){return J.replace(IX,TX)}function TX(J,Z,Q,$){let W="";for(let Y=parseInt(Z);Y<parseInt(Q);Y++)W+=$.replace(/\[\s*i\s*\]/g,"[ "+Y+" ]").replace(/UNROLLED_LOOP_INDEX/g,Y);return W}function pQ(J){let Z=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Z}function SX(J){let Z="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)Z="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)Z="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)Z="SHADOWMAP_TYPE_VSM";return Z}function vX(J){let Z="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:Z="ENVMAP_TYPE_CUBE";break;case 306:Z="ENVMAP_TYPE_CUBE_UV";break}return Z}function jX(J){let Z="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:Z="ENVMAP_MODE_REFRACTION";break}return Z}function fX(J){let Z="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:Z="ENVMAP_BLENDING_MULTIPLY";break;case 1:Z="ENVMAP_BLENDING_MIX";break;case 2:Z="ENVMAP_BLENDING_ADD";break}return Z}function yX(J){let Z=J.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,$=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:$,maxMip:Q}}function xX(J,Z,Q,$){let W=J.getContext(),Y=Q.defines,K=Q.vertexShader,X=Q.fragmentShader,H=SX(Q),q=vX(Q),G=jX(Q),V=fX(Q),U=yX(Q),F=LX(Q),N=CX(Y),R=W.createProgram(),D,E,M=Q.glslVersion?"#version "+Q.glslVersion+`
`:"";if(Q.isRawShaderMaterial){if(D=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(k9).join(`
`),D.length>0)D+=`
`;if(E=["#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N].filter(k9).join(`
`),E.length>0)E+=`
`}else D=[pQ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Q.batching?"#define USE_BATCHING":"",Q.batchingColor?"#define USE_BATCHING_COLOR":"",Q.instancing?"#define USE_INSTANCING":"",Q.instancingColor?"#define USE_INSTANCING_COLOR":"",Q.instancingMorph?"#define USE_INSTANCING_MORPH":"",Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.map?"#define USE_MAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+G:"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.displacementMap?"#define USE_DISPLACEMENTMAP":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.mapUv?"#define MAP_UV "+Q.mapUv:"",Q.alphaMapUv?"#define ALPHAMAP_UV "+Q.alphaMapUv:"",Q.lightMapUv?"#define LIGHTMAP_UV "+Q.lightMapUv:"",Q.aoMapUv?"#define AOMAP_UV "+Q.aoMapUv:"",Q.emissiveMapUv?"#define EMISSIVEMAP_UV "+Q.emissiveMapUv:"",Q.bumpMapUv?"#define BUMPMAP_UV "+Q.bumpMapUv:"",Q.normalMapUv?"#define NORMALMAP_UV "+Q.normalMapUv:"",Q.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Q.displacementMapUv:"",Q.metalnessMapUv?"#define METALNESSMAP_UV "+Q.metalnessMapUv:"",Q.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Q.roughnessMapUv:"",Q.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Q.anisotropyMapUv:"",Q.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Q.clearcoatMapUv:"",Q.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Q.clearcoatNormalMapUv:"",Q.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Q.clearcoatRoughnessMapUv:"",Q.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Q.iridescenceMapUv:"",Q.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Q.iridescenceThicknessMapUv:"",Q.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Q.sheenColorMapUv:"",Q.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Q.sheenRoughnessMapUv:"",Q.specularMapUv?"#define SPECULARMAP_UV "+Q.specularMapUv:"",Q.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Q.specularColorMapUv:"",Q.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Q.specularIntensityMapUv:"",Q.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Q.transmissionMapUv:"",Q.thicknessMapUv?"#define THICKNESSMAP_UV "+Q.thicknessMapUv:"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.flatShading?"#define FLAT_SHADED":"",Q.skinning?"#define USE_SKINNING":"",Q.morphTargets?"#define USE_MORPHTARGETS":"",Q.morphNormals&&Q.flatShading===!1?"#define USE_MORPHNORMALS":"",Q.morphColors?"#define USE_MORPHCOLORS":"",Q.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Q.morphTextureStride:"",Q.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Q.morphTargetsCount:"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(k9).join(`
`),E=[pQ(Q),"#define SHADER_TYPE "+Q.shaderType,"#define SHADER_NAME "+Q.shaderName,N,Q.useFog&&Q.fog?"#define USE_FOG":"",Q.useFog&&Q.fogExp2?"#define FOG_EXP2":"",Q.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Q.map?"#define USE_MAP":"",Q.matcap?"#define USE_MATCAP":"",Q.envMap?"#define USE_ENVMAP":"",Q.envMap?"#define "+q:"",Q.envMap?"#define "+G:"",Q.envMap?"#define "+V:"",U?"#define CUBEUV_TEXEL_WIDTH "+U.texelWidth:"",U?"#define CUBEUV_TEXEL_HEIGHT "+U.texelHeight:"",U?"#define CUBEUV_MAX_MIP "+U.maxMip+".0":"",Q.lightMap?"#define USE_LIGHTMAP":"",Q.aoMap?"#define USE_AOMAP":"",Q.bumpMap?"#define USE_BUMPMAP":"",Q.normalMap?"#define USE_NORMALMAP":"",Q.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Q.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Q.emissiveMap?"#define USE_EMISSIVEMAP":"",Q.anisotropy?"#define USE_ANISOTROPY":"",Q.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Q.clearcoat?"#define USE_CLEARCOAT":"",Q.clearcoatMap?"#define USE_CLEARCOATMAP":"",Q.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Q.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Q.dispersion?"#define USE_DISPERSION":"",Q.iridescence?"#define USE_IRIDESCENCE":"",Q.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Q.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Q.specularMap?"#define USE_SPECULARMAP":"",Q.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Q.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Q.roughnessMap?"#define USE_ROUGHNESSMAP":"",Q.metalnessMap?"#define USE_METALNESSMAP":"",Q.alphaMap?"#define USE_ALPHAMAP":"",Q.alphaTest?"#define USE_ALPHATEST":"",Q.alphaHash?"#define USE_ALPHAHASH":"",Q.sheen?"#define USE_SHEEN":"",Q.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Q.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Q.transmission?"#define USE_TRANSMISSION":"",Q.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Q.thicknessMap?"#define USE_THICKNESSMAP":"",Q.vertexTangents&&Q.flatShading===!1?"#define USE_TANGENT":"",Q.vertexColors||Q.instancingColor||Q.batchingColor?"#define USE_COLOR":"",Q.vertexAlphas?"#define USE_COLOR_ALPHA":"",Q.vertexUv1s?"#define USE_UV1":"",Q.vertexUv2s?"#define USE_UV2":"",Q.vertexUv3s?"#define USE_UV3":"",Q.pointsUvs?"#define USE_POINTS_UV":"",Q.gradientMap?"#define USE_GRADIENTMAP":"",Q.flatShading?"#define FLAT_SHADED":"",Q.doubleSided?"#define DOUBLE_SIDED":"",Q.flipSided?"#define FLIP_SIDED":"",Q.shadowMapEnabled?"#define USE_SHADOWMAP":"",Q.shadowMapEnabled?"#define "+H:"",Q.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Q.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Q.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Q.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Q.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Q.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Q.toneMapping!==0?"#define TONE_MAPPING":"",Q.toneMapping!==0?o0.tonemapping_pars_fragment:"",Q.toneMapping!==0?BX("toneMapping",Q.toneMapping):"",Q.dithering?"#define DITHERING":"",Q.opaque?"#define OPAQUE":"",o0.colorspace_pars_fragment,zX("linearToOutputTexel",Q.outputColorSpace),_X(),Q.useDepthPacking?"#define DEPTH_PACKING "+Q.depthPacking:"",`
`].filter(k9).join(`
`);if(K=sJ(K),K=xQ(K,Q),K=hQ(K,Q),X=sJ(X),X=xQ(X,Q),X=hQ(X,Q),K=bQ(K),X=bQ(X),Q.isRawShaderMaterial!==!0)M=`#version 300 es
`,D=[F,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,E=["#define varying in",Q.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Q.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E;let O=M+D+K,L=M+E+X,A=jQ(W,W.VERTEX_SHADER,O),k=jQ(W,W.FRAGMENT_SHADER,L);if(W.attachShader(R,A),W.attachShader(R,k),Q.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Q.index0AttributeName);else if(Q.morphTargets===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function B(v){if(J.debug.checkShaderErrors){let x=W.getProgramInfoLog(R).trim(),h=W.getShaderInfoLog(A).trim(),p=W.getShaderInfoLog(k).trim(),n=!0,m=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(n=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,A,k);else{let r=yQ(W,A,"vertex"),l=yQ(W,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+x+`
`+r+`
`+l)}else if(x!=="")console.warn("THREE.WebGLProgram: Program Info Log:",x);else if(h===""||p==="")m=!1;if(m)v.diagnostics={runnable:n,programLog:x,vertexShader:{log:h,prefix:D},fragmentShader:{log:p,prefix:E}}}W.deleteShader(A),W.deleteShader(k),S=new w9(W,R),z=kX(W,R)}let S;this.getUniforms=function(){if(S===void 0)B(this);return S};let z;this.getAttributes=function(){if(z===void 0)B(this);return z};let _=Q.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(_===!1)_=W.getProgramParameter(R,NX);return _},this.destroy=function(){$.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Q.shaderType,this.name=Q.shaderName,this.id=OX++,this.cacheKey=Z,this.usedTimes=1,this.program=R,this.vertexShader=A,this.fragmentShader=k,this}var hX=0;class y${constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:Z,fragmentShader:Q}=J,$=this._getShaderStage(Z),W=this._getShaderStage(Q),Y=this._getShaderCacheForMaterial(J);if(Y.has($)===!1)Y.add($),$.usedTimes++;if(Y.has(W)===!1)Y.add(W),W.usedTimes++;return this}remove(J){let Z=this.materialCache.get(J);for(let Q of Z)if(Q.usedTimes--,Q.usedTimes===0)this.shaderCache.delete(Q.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Z=this.materialCache,Q=Z.get(J);if(Q===void 0)Q=new Set,Z.set(J,Q);return Q}_getShaderStage(J){let Z=this.shaderCache,Q=Z.get(J);if(Q===void 0)Q=new x$(J),Z.set(J,Q);return Q}}class x${constructor(J){this.id=hX++,this.code=J,this.usedTimes=0}}function bX(J,Z,Q,$,W,Y,K){let X=new QZ,H=new y$,q=new Set,G=[],V=W.logarithmicDepthBuffer,U=W.vertexTextures,F=W.precision,N={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(z){if(q.add(z),z===0)return"uv";return`uv${z}`}function D(z,_,v,x,h){let p=x.fog,n=h.geometry,m=z.isMeshStandardMaterial?x.environment:null,r=(z.isMeshStandardMaterial?Q:Z).get(z.envMap||m),l=!!r&&r.mapping===306?r.image.height:null,E0=N[z.type];if(z.precision!==null){if(F=W.getMaxPrecision(z.precision),F!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",F,"instead.")}let D0=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,f0=D0!==void 0?D0.length:0,d0=0;if(n.morphAttributes.position!==void 0)d0=1;if(n.morphAttributes.normal!==void 0)d0=2;if(n.morphAttributes.color!==void 0)d0=3;let a,X0,c,$0;if(E0){let W8=z5[E0];a=W8.vertexShader,X0=W8.fragmentShader}else a=z.vertexShader,X0=z.fragmentShader,H.update(z),c=H.getVertexShaderID(z),$0=H.getFragmentShaderID(z);let d=J.getRenderTarget(),K0=J.state.buffers.depth.getReversed(),W0=h.isInstancedMesh===!0,w0=h.isBatchedMesh===!0,s=!!z.map,Z0=!!z.matcap,I=!!r,R0=!!z.aoMap,U0=!!z.lightMap,I0=!!z.bumpMap,Y0=!!z.normalMap,g0=!!z.displacementMap,L0=!!z.emissiveMap,A0=!!z.metalnessMap,T=!!z.roughnessMap,C=z.anisotropy>0,b=z.clearcoat>0,e=z.dispersion>0,Q0=z.iridescence>0,i=z.sheen>0,h0=z.transmission>0,O0=C&&!!z.anisotropyMap,_0=b&&!!z.clearcoatMap,m0=b&&!!z.clearcoatNormalMap,V0=b&&!!z.clearcoatRoughnessMap,C0=Q0&&!!z.iridescenceMap,t0=Q0&&!!z.iridescenceThicknessMap,u0=i&&!!z.sheenColorMap,k0=i&&!!z.sheenRoughnessMap,c0=!!z.specularMap,a0=!!z.specularColorMap,R8=!!z.specularIntensityMap,j=h0&&!!z.transmissionMap,q0=h0&&!!z.thicknessMap,t=!!z.gradientMap,J0=!!z.alphaMap,B0=z.alphaTest>0,M0=!!z.alphaHash,i0=!!z.extensions,B8=0;if(z.toneMapped){if(d===null||d.isXRRenderTarget===!0)B8=J.toneMapping}let f8={shaderID:E0,shaderType:z.type,shaderName:z.name,vertexShader:a,fragmentShader:X0,defines:z.defines,customVertexShaderID:c,customFragmentShaderID:$0,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:F,batching:w0,batchingColor:w0&&h._colorsTexture!==null,instancing:W0,instancingColor:W0&&h.instanceColor!==null,instancingMorph:W0&&h.morphTexture!==null,supportsVertexTextures:U,outputColorSpace:d===null?J.outputColorSpace:d.isXRRenderTarget===!0?d.texture.colorSpace:"srgb-linear",alphaToCoverage:!!z.alphaToCoverage,map:s,matcap:Z0,envMap:I,envMapMode:I&&r.mapping,envMapCubeUVHeight:l,aoMap:R0,lightMap:U0,bumpMap:I0,normalMap:Y0,displacementMap:U&&g0,emissiveMap:L0,normalMapObjectSpace:Y0&&z.normalMapType===1,normalMapTangentSpace:Y0&&z.normalMapType===0,metalnessMap:A0,roughnessMap:T,anisotropy:C,anisotropyMap:O0,clearcoat:b,clearcoatMap:_0,clearcoatNormalMap:m0,clearcoatRoughnessMap:V0,dispersion:e,iridescence:Q0,iridescenceMap:C0,iridescenceThicknessMap:t0,sheen:i,sheenColorMap:u0,sheenRoughnessMap:k0,specularMap:c0,specularColorMap:a0,specularIntensityMap:R8,transmission:h0,transmissionMap:j,thicknessMap:q0,gradientMap:t,opaque:z.transparent===!1&&z.blending===1&&z.alphaToCoverage===!1,alphaMap:J0,alphaTest:B0,alphaHash:M0,combine:z.combine,mapUv:s&&R(z.map.channel),aoMapUv:R0&&R(z.aoMap.channel),lightMapUv:U0&&R(z.lightMap.channel),bumpMapUv:I0&&R(z.bumpMap.channel),normalMapUv:Y0&&R(z.normalMap.channel),displacementMapUv:g0&&R(z.displacementMap.channel),emissiveMapUv:L0&&R(z.emissiveMap.channel),metalnessMapUv:A0&&R(z.metalnessMap.channel),roughnessMapUv:T&&R(z.roughnessMap.channel),anisotropyMapUv:O0&&R(z.anisotropyMap.channel),clearcoatMapUv:_0&&R(z.clearcoatMap.channel),clearcoatNormalMapUv:m0&&R(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V0&&R(z.clearcoatRoughnessMap.channel),iridescenceMapUv:C0&&R(z.iridescenceMap.channel),iridescenceThicknessMapUv:t0&&R(z.iridescenceThicknessMap.channel),sheenColorMapUv:u0&&R(z.sheenColorMap.channel),sheenRoughnessMapUv:k0&&R(z.sheenRoughnessMap.channel),specularMapUv:c0&&R(z.specularMap.channel),specularColorMapUv:a0&&R(z.specularColorMap.channel),specularIntensityMapUv:R8&&R(z.specularIntensityMap.channel),transmissionMapUv:j&&R(z.transmissionMap.channel),thicknessMapUv:q0&&R(z.thicknessMap.channel),alphaMapUv:J0&&R(z.alphaMap.channel),vertexTangents:!!n.attributes.tangent&&(Y0||C),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!n.attributes.uv&&(s||J0),fog:!!p,useFog:z.fog===!0,fogExp2:!!p&&p.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:V,reverseDepthBuffer:K0,skinning:h.isSkinnedMesh===!0,morphTargets:n.morphAttributes.position!==void 0,morphNormals:n.morphAttributes.normal!==void 0,morphColors:n.morphAttributes.color!==void 0,morphTargetsCount:f0,morphTextureStride:d0,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:K.numPlanes,numClipIntersection:K.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&v.length>0,shadowMapType:J.shadowMap.type,toneMapping:B8,decodeVideoTexture:s&&z.map.isVideoTexture===!0&&J8.getTransfer(z.map.colorSpace)==="srgb",decodeVideoTextureEmissive:L0&&z.emissiveMap.isVideoTexture===!0&&J8.getTransfer(z.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===2,flipSided:z.side===1,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:i0&&z.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(i0&&z.extensions.multiDraw===!0||w0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return f8.vertexUv1s=q.has(1),f8.vertexUv2s=q.has(2),f8.vertexUv3s=q.has(3),q.clear(),f8}function E(z){let _=[];if(z.shaderID)_.push(z.shaderID);else _.push(z.customVertexShaderID),_.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let v in z.defines)_.push(v),_.push(z.defines[v]);if(z.isRawShaderMaterial===!1)M(_,z),O(_,z),_.push(J.outputColorSpace);return _.push(z.customProgramCacheKey),_.join()}function M(z,_){z.push(_.precision),z.push(_.outputColorSpace),z.push(_.envMapMode),z.push(_.envMapCubeUVHeight),z.push(_.mapUv),z.push(_.alphaMapUv),z.push(_.lightMapUv),z.push(_.aoMapUv),z.push(_.bumpMapUv),z.push(_.normalMapUv),z.push(_.displacementMapUv),z.push(_.emissiveMapUv),z.push(_.metalnessMapUv),z.push(_.roughnessMapUv),z.push(_.anisotropyMapUv),z.push(_.clearcoatMapUv),z.push(_.clearcoatNormalMapUv),z.push(_.clearcoatRoughnessMapUv),z.push(_.iridescenceMapUv),z.push(_.iridescenceThicknessMapUv),z.push(_.sheenColorMapUv),z.push(_.sheenRoughnessMapUv),z.push(_.specularMapUv),z.push(_.specularColorMapUv),z.push(_.specularIntensityMapUv),z.push(_.transmissionMapUv),z.push(_.thicknessMapUv),z.push(_.combine),z.push(_.fogExp2),z.push(_.sizeAttenuation),z.push(_.morphTargetsCount),z.push(_.morphAttributeCount),z.push(_.numDirLights),z.push(_.numPointLights),z.push(_.numSpotLights),z.push(_.numSpotLightMaps),z.push(_.numHemiLights),z.push(_.numRectAreaLights),z.push(_.numDirLightShadows),z.push(_.numPointLightShadows),z.push(_.numSpotLightShadows),z.push(_.numSpotLightShadowsWithMaps),z.push(_.numLightProbes),z.push(_.shadowMapType),z.push(_.toneMapping),z.push(_.numClippingPlanes),z.push(_.numClipIntersection),z.push(_.depthPacking)}function O(z,_){if(X.disableAll(),_.supportsVertexTextures)X.enable(0);if(_.instancing)X.enable(1);if(_.instancingColor)X.enable(2);if(_.instancingMorph)X.enable(3);if(_.matcap)X.enable(4);if(_.envMap)X.enable(5);if(_.normalMapObjectSpace)X.enable(6);if(_.normalMapTangentSpace)X.enable(7);if(_.clearcoat)X.enable(8);if(_.iridescence)X.enable(9);if(_.alphaTest)X.enable(10);if(_.vertexColors)X.enable(11);if(_.vertexAlphas)X.enable(12);if(_.vertexUv1s)X.enable(13);if(_.vertexUv2s)X.enable(14);if(_.vertexUv3s)X.enable(15);if(_.vertexTangents)X.enable(16);if(_.anisotropy)X.enable(17);if(_.alphaHash)X.enable(18);if(_.batching)X.enable(19);if(_.dispersion)X.enable(20);if(_.batchingColor)X.enable(21);if(z.push(X.mask),X.disableAll(),_.fog)X.enable(0);if(_.useFog)X.enable(1);if(_.flatShading)X.enable(2);if(_.logarithmicDepthBuffer)X.enable(3);if(_.reverseDepthBuffer)X.enable(4);if(_.skinning)X.enable(5);if(_.morphTargets)X.enable(6);if(_.morphNormals)X.enable(7);if(_.morphColors)X.enable(8);if(_.premultipliedAlpha)X.enable(9);if(_.shadowMapEnabled)X.enable(10);if(_.doubleSided)X.enable(11);if(_.flipSided)X.enable(12);if(_.useDepthPacking)X.enable(13);if(_.dithering)X.enable(14);if(_.transmission)X.enable(15);if(_.sheen)X.enable(16);if(_.opaque)X.enable(17);if(_.pointsUvs)X.enable(18);if(_.decodeVideoTexture)X.enable(19);if(_.decodeVideoTextureEmissive)X.enable(20);if(_.alphaToCoverage)X.enable(21);z.push(X.mask)}function L(z){let _=N[z.type],v;if(_){let x=z5[_];v=Q6.clone(x.uniforms)}else v=z.uniforms;return v}function A(z,_){let v;for(let x=0,h=G.length;x<h;x++){let p=G[x];if(p.cacheKey===_){v=p,++v.usedTimes;break}}if(v===void 0)v=new xX(J,_,z,Y),G.push(v);return v}function k(z){if(--z.usedTimes===0){let _=G.indexOf(z);G[_]=G[G.length-1],G.pop(),z.destroy()}}function B(z){H.remove(z)}function S(){H.dispose()}return{getParameters:D,getProgramCacheKey:E,getUniforms:L,acquireProgram:A,releaseProgram:k,releaseShaderCache:B,programs:G,dispose:S}}function pX(){let J=new WeakMap;function Z(K){return J.has(K)}function Q(K){let X=J.get(K);if(X===void 0)X={},J.set(K,X);return X}function $(K){J.delete(K)}function W(K,X,H){J.get(K)[X]=H}function Y(){J=new WeakMap}return{has:Z,get:Q,remove:$,update:W,dispose:Y}}function gX(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.material.id!==Z.material.id)return J.material.id-Z.material.id;else if(J.z!==Z.z)return J.z-Z.z;else return J.id-Z.id}function gQ(J,Z){if(J.groupOrder!==Z.groupOrder)return J.groupOrder-Z.groupOrder;else if(J.renderOrder!==Z.renderOrder)return J.renderOrder-Z.renderOrder;else if(J.z!==Z.z)return Z.z-J.z;else return J.id-Z.id}function uQ(){let J=[],Z=0,Q=[],$=[],W=[];function Y(){Z=0,Q.length=0,$.length=0,W.length=0}function K(V,U,F,N,R,D){let E=J[Z];if(E===void 0)E={id:V.id,object:V,geometry:U,material:F,groupOrder:N,renderOrder:V.renderOrder,z:R,group:D},J[Z]=E;else E.id=V.id,E.object=V,E.geometry=U,E.material=F,E.groupOrder=N,E.renderOrder=V.renderOrder,E.z=R,E.group=D;return Z++,E}function X(V,U,F,N,R,D){let E=K(V,U,F,N,R,D);if(F.transmission>0)$.push(E);else if(F.transparent===!0)W.push(E);else Q.push(E)}function H(V,U,F,N,R,D){let E=K(V,U,F,N,R,D);if(F.transmission>0)$.unshift(E);else if(F.transparent===!0)W.unshift(E);else Q.unshift(E)}function q(V,U){if(Q.length>1)Q.sort(V||gX);if($.length>1)$.sort(U||gQ);if(W.length>1)W.sort(U||gQ)}function G(){for(let V=Z,U=J.length;V<U;V++){let F=J[V];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Q,transmissive:$,transparent:W,init:Y,push:X,unshift:H,finish:G,sort:q}}function uX(){let J=new WeakMap;function Z($,W){let Y=J.get($),K;if(Y===void 0)K=new uQ,J.set($,[K]);else if(W>=Y.length)K=new uQ,Y.push(K);else K=Y[W];return K}function Q(){J=new WeakMap}return{get:Z,dispose:Q}}function mX(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={direction:new w,color:new P0};break;case"SpotLight":Q={position:new w,direction:new w,color:new P0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Q={position:new w,color:new P0,distance:0,decay:0};break;case"HemisphereLight":Q={direction:new w,skyColor:new P0,groundColor:new P0};break;case"RectAreaLight":Q={color:new P0,position:new w,halfWidth:new w,halfHeight:new w};break}return J[Z.id]=Q,Q}}}function lX(){let J={};return{get:function(Z){if(J[Z.id]!==void 0)return J[Z.id];let Q;switch(Z.type){case"DirectionalLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":Q={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Z.id]=Q,Q}}}var dX=0;function cX(J,Z){return(Z.castShadow?2:0)-(J.castShadow?2:0)+(Z.map?1:0)-(J.map?1:0)}function nX(J){let Z=new mX,Q=lX(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)$.probe.push(new w);let W=new w,Y=new X8,K=new X8;function X(q){let G=0,V=0,U=0;for(let z=0;z<9;z++)$.probe[z].set(0,0,0);let F=0,N=0,R=0,D=0,E=0,M=0,O=0,L=0,A=0,k=0,B=0;q.sort(cX);for(let z=0,_=q.length;z<_;z++){let v=q[z],x=v.color,h=v.intensity,p=v.distance,n=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)G+=x.r*h,V+=x.g*h,U+=x.b*h;else if(v.isLightProbe){for(let m=0;m<9;m++)$.probe[m].addScaledVector(v.sh.coefficients[m],h);B++}else if(v.isDirectionalLight){let m=Z.get(v);if(m.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let r=v.shadow,l=Q.get(v);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,$.directionalShadow[F]=l,$.directionalShadowMap[F]=n,$.directionalShadowMatrix[F]=v.shadow.matrix,M++}$.directional[F]=m,F++}else if(v.isSpotLight){let m=Z.get(v);m.position.setFromMatrixPosition(v.matrixWorld),m.color.copy(x).multiplyScalar(h),m.distance=p,m.coneCos=Math.cos(v.angle),m.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),m.decay=v.decay,$.spot[R]=m;let r=v.shadow;if(v.map){if($.spotLightMap[A]=v.map,A++,r.updateMatrices(v),v.castShadow)k++}if($.spotLightMatrix[R]=r.matrix,v.castShadow){let l=Q.get(v);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,$.spotShadow[R]=l,$.spotShadowMap[R]=n,L++}R++}else if(v.isRectAreaLight){let m=Z.get(v);m.color.copy(x).multiplyScalar(h),m.halfWidth.set(v.width*0.5,0,0),m.halfHeight.set(0,v.height*0.5,0),$.rectArea[D]=m,D++}else if(v.isPointLight){let m=Z.get(v);if(m.color.copy(v.color).multiplyScalar(v.intensity),m.distance=v.distance,m.decay=v.decay,v.castShadow){let r=v.shadow,l=Q.get(v);l.shadowIntensity=r.intensity,l.shadowBias=r.bias,l.shadowNormalBias=r.normalBias,l.shadowRadius=r.radius,l.shadowMapSize=r.mapSize,l.shadowCameraNear=r.camera.near,l.shadowCameraFar=r.camera.far,$.pointShadow[N]=l,$.pointShadowMap[N]=n,$.pointShadowMatrix[N]=v.shadow.matrix,O++}$.point[N]=m,N++}else if(v.isHemisphereLight){let m=Z.get(v);m.skyColor.copy(v.color).multiplyScalar(h),m.groundColor.copy(v.groundColor).multiplyScalar(h),$.hemi[E]=m,E++}}if(D>0)if(J.has("OES_texture_float_linear")===!0)$.rectAreaLTC1=N0.LTC_FLOAT_1,$.rectAreaLTC2=N0.LTC_FLOAT_2;else $.rectAreaLTC1=N0.LTC_HALF_1,$.rectAreaLTC2=N0.LTC_HALF_2;$.ambient[0]=G,$.ambient[1]=V,$.ambient[2]=U;let S=$.hash;if(S.directionalLength!==F||S.pointLength!==N||S.spotLength!==R||S.rectAreaLength!==D||S.hemiLength!==E||S.numDirectionalShadows!==M||S.numPointShadows!==O||S.numSpotShadows!==L||S.numSpotMaps!==A||S.numLightProbes!==B)$.directional.length=F,$.spot.length=R,$.rectArea.length=D,$.point.length=N,$.hemi.length=E,$.directionalShadow.length=M,$.directionalShadowMap.length=M,$.pointShadow.length=O,$.pointShadowMap.length=O,$.spotShadow.length=L,$.spotShadowMap.length=L,$.directionalShadowMatrix.length=M,$.pointShadowMatrix.length=O,$.spotLightMatrix.length=L+A-k,$.spotLightMap.length=A,$.numSpotLightShadowsWithMaps=k,$.numLightProbes=B,S.directionalLength=F,S.pointLength=N,S.spotLength=R,S.rectAreaLength=D,S.hemiLength=E,S.numDirectionalShadows=M,S.numPointShadows=O,S.numSpotShadows=L,S.numSpotMaps=A,S.numLightProbes=B,$.version=dX++}function H(q,G){let V=0,U=0,F=0,N=0,R=0,D=G.matrixWorldInverse;for(let E=0,M=q.length;E<M;E++){let O=q[E];if(O.isDirectionalLight){let L=$.directional[V];L.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),L.direction.sub(W),L.direction.transformDirection(D),V++}else if(O.isSpotLight){let L=$.spot[F];L.position.setFromMatrixPosition(O.matrixWorld),L.position.applyMatrix4(D),L.direction.setFromMatrixPosition(O.matrixWorld),W.setFromMatrixPosition(O.target.matrixWorld),L.direction.sub(W),L.direction.transformDirection(D),F++}else if(O.isRectAreaLight){let L=$.rectArea[N];L.position.setFromMatrixPosition(O.matrixWorld),L.position.applyMatrix4(D),K.identity(),Y.copy(O.matrixWorld),Y.premultiply(D),K.extractRotation(Y),L.halfWidth.set(O.width*0.5,0,0),L.halfHeight.set(0,O.height*0.5,0),L.halfWidth.applyMatrix4(K),L.halfHeight.applyMatrix4(K),N++}else if(O.isPointLight){let L=$.point[U];L.position.setFromMatrixPosition(O.matrixWorld),L.position.applyMatrix4(D),U++}else if(O.isHemisphereLight){let L=$.hemi[R];L.direction.setFromMatrixPosition(O.matrixWorld),L.direction.transformDirection(D),R++}}}return{setup:X,setupView:H,state:$}}function mQ(J){let Z=new nX(J),Q=[],$=[];function W(G){q.camera=G,Q.length=0,$.length=0}function Y(G){Q.push(G)}function K(G){$.push(G)}function X(){Z.setup(Q)}function H(G){Z.setupView(Q,G)}let q={lightsArray:Q,shadowsArray:$,camera:null,lights:Z,transmissionRenderTarget:{}};return{init:W,state:q,setupLights:X,setupLightsView:H,pushLight:Y,pushShadow:K}}function sX(J){let Z=new WeakMap;function Q(W,Y=0){let K=Z.get(W),X;if(K===void 0)X=new mQ(J),Z.set(W,[X]);else if(Y>=K.length)X=new mQ(J),K.push(X);else X=K[Y];return X}function $(){Z=new WeakMap}return{get:Q,dispose:$}}class h$ extends x5{static get type(){return"MeshDepthMaterial"}constructor(J){super();this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class b$ extends x5{static get type(){return"MeshDistanceMaterial"}constructor(J){super();this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var iX=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oX=`uniform sampler2D shadow_pass;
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
}`;function aX(J,Z,Q){let $=new c7,W=new o,Y=new o,K=new G8,X=new h$({depthPacking:3201}),H=new b$,q={},G=Q.maxTextureSize,V={[0]:1,[1]:0,[2]:2},U=new _8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:iX,fragmentShader:oX}),F=U.clone();F.defines.HORIZONTAL_PASS=1;let N=new U8;N.setAttribute("position",new O8(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let R=new H0(N,U),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let E=this.type;this.render=function(k,B,S){if(D.enabled===!1)return;if(D.autoUpdate===!1&&D.needsUpdate===!1)return;if(k.length===0)return;let z=J.getRenderTarget(),_=J.getActiveCubeFace(),v=J.getActiveMipmapLevel(),x=J.state;x.setBlending(0),x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let h=E!==3&&this.type===3,p=E===3&&this.type!==3;for(let n=0,m=k.length;n<m;n++){let r=k[n],l=r.shadow;if(l===void 0){console.warn("THREE.WebGLShadowMap:",r,"has no shadow.");continue}if(l.autoUpdate===!1&&l.needsUpdate===!1)continue;W.copy(l.mapSize);let E0=l.getFrameExtents();if(W.multiply(E0),Y.copy(l.mapSize),W.x>G||W.y>G){if(W.x>G)Y.x=Math.floor(G/E0.x),W.x=Y.x*E0.x,l.mapSize.x=Y.x;if(W.y>G)Y.y=Math.floor(G/E0.y),W.y=Y.y*E0.y,l.mapSize.y=Y.y}if(l.map===null||h===!0||p===!0){let f0=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(l.map!==null)l.map.dispose();l.map=new b8(W.x,W.y,f0),l.map.texture.name=r.name+".shadowMap",l.camera.updateProjectionMatrix()}J.setRenderTarget(l.map),J.clear();let D0=l.getViewportCount();for(let f0=0;f0<D0;f0++){let d0=l.getViewport(f0);K.set(Y.x*d0.x,Y.y*d0.y,Y.x*d0.z,Y.y*d0.w),x.viewport(K),l.updateMatrices(r,f0),$=l.getFrustum(),L(B,S,l.camera,r,this.type)}if(l.isPointLightShadow!==!0&&this.type===3)M(l,S);l.needsUpdate=!1}E=this.type,D.needsUpdate=!1,J.setRenderTarget(z,_,v)};function M(k,B){let S=Z.update(R);if(U.defines.VSM_SAMPLES!==k.blurSamples)U.defines.VSM_SAMPLES=k.blurSamples,F.defines.VSM_SAMPLES=k.blurSamples,U.needsUpdate=!0,F.needsUpdate=!0;if(k.mapPass===null)k.mapPass=new b8(W.x,W.y);U.uniforms.shadow_pass.value=k.map.texture,U.uniforms.resolution.value=k.mapSize,U.uniforms.radius.value=k.radius,J.setRenderTarget(k.mapPass),J.clear(),J.renderBufferDirect(B,null,S,U,R,null),F.uniforms.shadow_pass.value=k.mapPass.texture,F.uniforms.resolution.value=k.mapSize,F.uniforms.radius.value=k.radius,J.setRenderTarget(k.map),J.clear(),J.renderBufferDirect(B,null,S,F,R,null)}function O(k,B,S,z){let _=null,v=S.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(v!==void 0)_=v;else if(_=S.isPointLight===!0?H:X,J.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let x=_.uuid,h=B.uuid,p=q[x];if(p===void 0)p={},q[x]=p;let n=p[h];if(n===void 0)n=_.clone(),p[h]=n,B.addEventListener("dispose",A);_=n}if(_.visible=B.visible,_.wireframe=B.wireframe,z===3)_.side=B.shadowSide!==null?B.shadowSide:B.side;else _.side=B.shadowSide!==null?B.shadowSide:V[B.side];if(_.alphaMap=B.alphaMap,_.alphaTest=B.alphaTest,_.map=B.map,_.clipShadows=B.clipShadows,_.clippingPlanes=B.clippingPlanes,_.clipIntersection=B.clipIntersection,_.displacementMap=B.displacementMap,_.displacementScale=B.displacementScale,_.displacementBias=B.displacementBias,_.wireframeLinewidth=B.wireframeLinewidth,_.linewidth=B.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let x=J.properties.get(_);x.light=S}return _}function L(k,B,S,z,_){if(k.visible===!1)return;if(k.layers.test(B.layers)&&(k.isMesh||k.isLine||k.isPoints)){if((k.castShadow||k.receiveShadow&&_===3)&&(!k.frustumCulled||$.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,k.matrixWorld);let h=Z.update(k),p=k.material;if(Array.isArray(p)){let n=h.groups;for(let m=0,r=n.length;m<r;m++){let l=n[m],E0=p[l.materialIndex];if(E0&&E0.visible){let D0=O(k,E0,z,_);k.onBeforeShadow(J,k,B,S,h,D0,l),J.renderBufferDirect(S,null,h,D0,k,l),k.onAfterShadow(J,k,B,S,h,D0,l)}}}else if(p.visible){let n=O(k,p,z,_);k.onBeforeShadow(J,k,B,S,h,n,null),J.renderBufferDirect(S,null,h,n,k,null),k.onAfterShadow(J,k,B,S,h,n,null)}}}let x=k.children;for(let h=0,p=x.length;h<p;h++)L(x[h],B,S,z,_)}function A(k){k.target.removeEventListener("dispose",A);for(let S in q){let z=q[S],_=k.target.uuid;if(_ in z)z[_].dispose(),delete z[_]}}}var rX={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};function tX(J,Z){function Q(){let j=!1,q0=new G8,t=null,J0=new G8(0,0,0,0);return{setMask:function(B0){if(t!==B0&&!j)J.colorMask(B0,B0,B0,B0),t=B0},setLocked:function(B0){j=B0},setClear:function(B0,M0,i0,B8,f8){if(f8===!0)B0*=B8,M0*=B8,i0*=B8;if(q0.set(B0,M0,i0,B8),J0.equals(q0)===!1)J.clearColor(B0,M0,i0,B8),J0.copy(q0)},reset:function(){j=!1,t=null,J0.set(-1,0,0,0)}}}function $(){let j=!1,q0=!1,t=null,J0=null,B0=null;return{setReversed:function(M0){if(q0!==M0){let i0=Z.get("EXT_clip_control");if(q0)i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.ZERO_TO_ONE_EXT);else i0.clipControlEXT(i0.LOWER_LEFT_EXT,i0.NEGATIVE_ONE_TO_ONE_EXT);let B8=B0;B0=null,this.setClear(B8)}q0=M0},getReversed:function(){return q0},setTest:function(M0){if(M0)d(J.DEPTH_TEST);else K0(J.DEPTH_TEST)},setMask:function(M0){if(t!==M0&&!j)J.depthMask(M0),t=M0},setFunc:function(M0){if(q0)M0=rX[M0];if(J0!==M0){switch(M0){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}J0=M0}},setLocked:function(M0){j=M0},setClear:function(M0){if(B0!==M0){if(q0)M0=1-M0;J.clearDepth(M0),B0=M0}},reset:function(){j=!1,t=null,J0=null,B0=null,q0=!1}}}function W(){let j=!1,q0=null,t=null,J0=null,B0=null,M0=null,i0=null,B8=null,f8=null;return{setTest:function(W8){if(!j)if(W8)d(J.STENCIL_TEST);else K0(J.STENCIL_TEST)},setMask:function(W8){if(q0!==W8&&!j)J.stencilMask(W8),q0=W8},setFunc:function(W8,A5,R5){if(t!==W8||J0!==A5||B0!==R5)J.stencilFunc(W8,A5,R5),t=W8,J0=A5,B0=R5},setOp:function(W8,A5,R5){if(M0!==W8||i0!==A5||B8!==R5)J.stencilOp(W8,A5,R5),M0=W8,i0=A5,B8=R5},setLocked:function(W8){j=W8},setClear:function(W8){if(f8!==W8)J.clearStencil(W8),f8=W8},reset:function(){j=!1,q0=null,t=null,J0=null,B0=null,M0=null,i0=null,B8=null,f8=null}}}let Y=new Q,K=new $,X=new W,H=new WeakMap,q=new WeakMap,G={},V={},U=new WeakMap,F=[],N=null,R=!1,D=null,E=null,M=null,O=null,L=null,A=null,k=null,B=new P0(0,0,0),S=0,z=!1,_=null,v=null,x=null,h=null,p=null,n=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),m=!1,r=0,l=J.getParameter(J.VERSION);if(l.indexOf("WebGL")!==-1)r=parseFloat(/^WebGL (\d)/.exec(l)[1]),m=r>=1;else if(l.indexOf("OpenGL ES")!==-1)r=parseFloat(/^OpenGL ES (\d)/.exec(l)[1]),m=r>=2;let E0=null,D0={},f0=J.getParameter(J.SCISSOR_BOX),d0=J.getParameter(J.VIEWPORT),a=new G8().fromArray(f0),X0=new G8().fromArray(d0);function c(j,q0,t,J0){let B0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(j,M0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let i0=0;i0<t;i0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(q0,0,J.RGBA,1,1,J0,0,J.RGBA,J.UNSIGNED_BYTE,B0);else J.texImage2D(q0+i0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,B0);return M0}let $0={};$0[J.TEXTURE_2D]=c(J.TEXTURE_2D,J.TEXTURE_2D,1),$0[J.TEXTURE_CUBE_MAP]=c(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),$0[J.TEXTURE_2D_ARRAY]=c(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),$0[J.TEXTURE_3D]=c(J.TEXTURE_3D,J.TEXTURE_3D,1,1),Y.setClear(0,0,0,1),K.setClear(1),X.setClear(0),d(J.DEPTH_TEST),K.setFunc(3),I0(!1),Y0(1),d(J.CULL_FACE),R0(0);function d(j){if(G[j]!==!0)J.enable(j),G[j]=!0}function K0(j){if(G[j]!==!1)J.disable(j),G[j]=!1}function W0(j,q0){if(V[j]!==q0){if(J.bindFramebuffer(j,q0),V[j]=q0,j===J.DRAW_FRAMEBUFFER)V[J.FRAMEBUFFER]=q0;if(j===J.FRAMEBUFFER)V[J.DRAW_FRAMEBUFFER]=q0;return!0}return!1}function w0(j,q0){let t=F,J0=!1;if(j){if(t=U.get(q0),t===void 0)t=[],U.set(q0,t);let B0=j.textures;if(t.length!==B0.length||t[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,i0=B0.length;M0<i0;M0++)t[M0]=J.COLOR_ATTACHMENT0+M0;t.length=B0.length,J0=!0}}else if(t[0]!==J.BACK)t[0]=J.BACK,J0=!0;if(J0)J.drawBuffers(t)}function s(j){if(N!==j)return J.useProgram(j),N=j,!0;return!1}let Z0={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};Z0[103]=J.MIN,Z0[104]=J.MAX;let I={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function R0(j,q0,t,J0,B0,M0,i0,B8,f8,W8){if(j===0){if(R===!0)K0(J.BLEND),R=!1;return}if(R===!1)d(J.BLEND),R=!0;if(j!==5){if(j!==D||W8!==z){if(E!==100||L!==100)J.blendEquation(J.FUNC_ADD),E=100,L=100;if(W8)switch(j){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}M=null,O=null,A=null,k=null,B.set(0,0,0),S=0,D=j,z=W8}return}if(B0=B0||q0,M0=M0||t,i0=i0||J0,q0!==E||B0!==L)J.blendEquationSeparate(Z0[q0],Z0[B0]),E=q0,L=B0;if(t!==M||J0!==O||M0!==A||i0!==k)J.blendFuncSeparate(I[t],I[J0],I[M0],I[i0]),M=t,O=J0,A=M0,k=i0;if(B8.equals(B)===!1||f8!==S)J.blendColor(B8.r,B8.g,B8.b,f8),B.copy(B8),S=f8;D=j,z=!1}function U0(j,q0){j.side===2?K0(J.CULL_FACE):d(J.CULL_FACE);let t=j.side===1;if(q0)t=!t;I0(t),j.blending===1&&j.transparent===!1?R0(0):R0(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),K.setFunc(j.depthFunc),K.setTest(j.depthTest),K.setMask(j.depthWrite),Y.setMask(j.colorWrite);let J0=j.stencilWrite;if(X.setTest(J0),J0)X.setMask(j.stencilWriteMask),X.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),X.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);L0(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?d(J.SAMPLE_ALPHA_TO_COVERAGE):K0(J.SAMPLE_ALPHA_TO_COVERAGE)}function I0(j){if(_!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);_=j}}function Y0(j){if(j!==0){if(d(J.CULL_FACE),j!==v)if(j===1)J.cullFace(J.BACK);else if(j===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else K0(J.CULL_FACE);v=j}function g0(j){if(j!==x){if(m)J.lineWidth(j);x=j}}function L0(j,q0,t){if(j){if(d(J.POLYGON_OFFSET_FILL),h!==q0||p!==t)J.polygonOffset(q0,t),h=q0,p=t}else K0(J.POLYGON_OFFSET_FILL)}function A0(j){if(j)d(J.SCISSOR_TEST);else K0(J.SCISSOR_TEST)}function T(j){if(j===void 0)j=J.TEXTURE0+n-1;if(E0!==j)J.activeTexture(j),E0=j}function C(j,q0,t){if(t===void 0)if(E0===null)t=J.TEXTURE0+n-1;else t=E0;let J0=D0[t];if(J0===void 0)J0={type:void 0,texture:void 0},D0[t]=J0;if(J0.type!==j||J0.texture!==q0){if(E0!==t)J.activeTexture(t),E0=t;J.bindTexture(j,q0||$0[j]),J0.type=j,J0.texture=q0}}function b(){let j=D0[E0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function e(){try{J.compressedTexImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q0(){try{J.compressedTexImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function i(){try{J.texSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function h0(){try{J.texSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function O0(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _0(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function m0(){try{J.texStorage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function V0(){try{J.texStorage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function C0(){try{J.texImage2D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function t0(){try{J.texImage3D.apply(J,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function u0(j){if(a.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),a.copy(j)}function k0(j){if(X0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),X0.copy(j)}function c0(j,q0){let t=q.get(q0);if(t===void 0)t=new WeakMap,q.set(q0,t);let J0=t.get(j);if(J0===void 0)J0=J.getUniformBlockIndex(q0,j.name),t.set(j,J0)}function a0(j,q0){let J0=q.get(q0).get(j);if(H.get(q0)!==J0)J.uniformBlockBinding(q0,J0,j.__bindingPointIndex),H.set(q0,J0)}function R8(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),K.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),G={},E0=null,D0={},V={},U=new WeakMap,F=[],N=null,R=!1,D=null,E=null,M=null,O=null,L=null,A=null,k=null,B=new P0(0,0,0),S=0,z=!1,_=null,v=null,x=null,h=null,p=null,a.set(0,0,J.canvas.width,J.canvas.height),X0.set(0,0,J.canvas.width,J.canvas.height),Y.reset(),K.reset(),X.reset()}return{buffers:{color:Y,depth:K,stencil:X},enable:d,disable:K0,bindFramebuffer:W0,drawBuffers:w0,useProgram:s,setBlending:R0,setMaterial:U0,setFlipSided:I0,setCullFace:Y0,setLineWidth:g0,setPolygonOffset:L0,setScissorTest:A0,activeTexture:T,bindTexture:C,unbindTexture:b,compressedTexImage2D:e,compressedTexImage3D:Q0,texImage2D:C0,texImage3D:t0,updateUBOMapping:c0,uniformBlockBinding:a0,texStorage2D:m0,texStorage3D:V0,texSubImage2D:i,texSubImage3D:h0,compressedTexSubImage2D:O0,compressedTexSubImage3D:_0,scissor:u0,viewport:k0,reset:R8}}function lQ(J,Z,Q,$){let W=eX($);switch(Q){case 1021:return J*Z;case 1024:return J*Z;case 1025:return J*Z*2;case 1028:return J*Z/W.components*W.byteLength;case 1029:return J*Z/W.components*W.byteLength;case 1030:return J*Z*2/W.components*W.byteLength;case 1031:return J*Z*2/W.components*W.byteLength;case 1022:return J*Z*3/W.components*W.byteLength;case 1023:return J*Z*4/W.components*W.byteLength;case 1033:return J*Z*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Z,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Z,8)/2;case 36196:case 37492:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*8;case 37496:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Z+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Z+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Z+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Z+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Z+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Z+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Z+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Z+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Z+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Z+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Z+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Z+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Z+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Z+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Z/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Z/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Z/4)*16}throw Error(`Unable to determine texture byte length for ${Q} format.`)}function eX(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${J}.`)}function JH(J,Z,Q,$,W,Y,K){let X=Z.has("WEBGL_multisampled_render_to_texture")?Z.get("WEBGL_multisampled_render_to_texture"):null,H=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new o,G=new WeakMap,V,U=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function N(T,C){return F?new OffscreenCanvas(T,C):x7("canvas")}function R(T,C,b){let e=1,Q0=A0(T);if(Q0.width>b||Q0.height>b)e=b/Math.max(Q0.width,Q0.height);if(e<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let i=Math.floor(e*Q0.width),h0=Math.floor(e*Q0.height);if(V===void 0)V=N(i,h0);let O0=C?N(i,h0):V;return O0.width=i,O0.height=h0,O0.getContext("2d").drawImage(T,0,0,i,h0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q0.width+"x"+Q0.height+") to ("+i+"x"+h0+")."),O0}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q0.width+"x"+Q0.height+").");return T}return T}function D(T){return T.generateMipmaps}function E(T){J.generateMipmap(T)}function M(T){if(T.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function O(T,C,b,e,Q0=!1){if(T!==null){if(J[T]!==void 0)return J[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let i=C;if(C===J.RED){if(b===J.FLOAT)i=J.R32F;if(b===J.HALF_FLOAT)i=J.R16F;if(b===J.UNSIGNED_BYTE)i=J.R8}if(C===J.RED_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.R8UI;if(b===J.UNSIGNED_SHORT)i=J.R16UI;if(b===J.UNSIGNED_INT)i=J.R32UI;if(b===J.BYTE)i=J.R8I;if(b===J.SHORT)i=J.R16I;if(b===J.INT)i=J.R32I}if(C===J.RG){if(b===J.FLOAT)i=J.RG32F;if(b===J.HALF_FLOAT)i=J.RG16F;if(b===J.UNSIGNED_BYTE)i=J.RG8}if(C===J.RG_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RG8UI;if(b===J.UNSIGNED_SHORT)i=J.RG16UI;if(b===J.UNSIGNED_INT)i=J.RG32UI;if(b===J.BYTE)i=J.RG8I;if(b===J.SHORT)i=J.RG16I;if(b===J.INT)i=J.RG32I}if(C===J.RGB_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGB8UI;if(b===J.UNSIGNED_SHORT)i=J.RGB16UI;if(b===J.UNSIGNED_INT)i=J.RGB32UI;if(b===J.BYTE)i=J.RGB8I;if(b===J.SHORT)i=J.RGB16I;if(b===J.INT)i=J.RGB32I}if(C===J.RGBA_INTEGER){if(b===J.UNSIGNED_BYTE)i=J.RGBA8UI;if(b===J.UNSIGNED_SHORT)i=J.RGBA16UI;if(b===J.UNSIGNED_INT)i=J.RGBA32UI;if(b===J.BYTE)i=J.RGBA8I;if(b===J.SHORT)i=J.RGBA16I;if(b===J.INT)i=J.RGBA32I}if(C===J.RGB){if(b===J.UNSIGNED_INT_5_9_9_9_REV)i=J.RGB9_E5}if(C===J.RGBA){let h0=Q0?"linear":J8.getTransfer(e);if(b===J.FLOAT)i=J.RGBA32F;if(b===J.HALF_FLOAT)i=J.RGBA16F;if(b===J.UNSIGNED_BYTE)i=h0==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(b===J.UNSIGNED_SHORT_4_4_4_4)i=J.RGBA4;if(b===J.UNSIGNED_SHORT_5_5_5_1)i=J.RGB5_A1}if(i===J.R16F||i===J.R32F||i===J.RG16F||i===J.RG32F||i===J.RGBA16F||i===J.RGBA32F)Z.get("EXT_color_buffer_float");return i}function L(T,C){let b;if(T){if(C===null||C===1014||C===1020)b=J.DEPTH24_STENCIL8;else if(C===1015)b=J.DEPTH32F_STENCIL8;else if(C===1012)b=J.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(C===null||C===1014||C===1020)b=J.DEPTH_COMPONENT24;else if(C===1015)b=J.DEPTH_COMPONENT32F;else if(C===1012)b=J.DEPTH_COMPONENT16;return b}function A(T,C){if(D(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006)return Math.log2(Math.max(C.width,C.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return C.mipmaps.length;else return 1}function k(T){let C=T.target;if(C.removeEventListener("dispose",k),S(C),C.isVideoTexture)G.delete(C)}function B(T){let C=T.target;C.removeEventListener("dispose",B),_(C)}function S(T){let C=$.get(T);if(C.__webglInit===void 0)return;let b=T.source,e=U.get(b);if(e){let Q0=e[C.__cacheKey];if(Q0.usedTimes--,Q0.usedTimes===0)z(T);if(Object.keys(e).length===0)U.delete(b)}$.remove(T)}function z(T){let C=$.get(T);J.deleteTexture(C.__webglTexture);let b=T.source,e=U.get(b);delete e[C.__cacheKey],K.memory.textures--}function _(T){let C=$.get(T);if(T.depthTexture)T.depthTexture.dispose(),$.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(C.__webglFramebuffer[e]))for(let Q0=0;Q0<C.__webglFramebuffer[e].length;Q0++)J.deleteFramebuffer(C.__webglFramebuffer[e][Q0]);else J.deleteFramebuffer(C.__webglFramebuffer[e]);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer[e])}else{if(Array.isArray(C.__webglFramebuffer))for(let e=0;e<C.__webglFramebuffer.length;e++)J.deleteFramebuffer(C.__webglFramebuffer[e]);else J.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer)J.deleteRenderbuffer(C.__webglDepthbuffer);if(C.__webglMultisampledFramebuffer)J.deleteFramebuffer(C.__webglMultisampledFramebuffer);if(C.__webglColorRenderbuffer){for(let e=0;e<C.__webglColorRenderbuffer.length;e++)if(C.__webglColorRenderbuffer[e])J.deleteRenderbuffer(C.__webglColorRenderbuffer[e])}if(C.__webglDepthRenderbuffer)J.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let b=T.textures;for(let e=0,Q0=b.length;e<Q0;e++){let i=$.get(b[e]);if(i.__webglTexture)J.deleteTexture(i.__webglTexture),K.memory.textures--;$.remove(b[e])}$.remove(T)}let v=0;function x(){v=0}function h(){let T=v;if(T>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+W.maxTextures);return v+=1,T}function p(T){let C=[];return C.push(T.wrapS),C.push(T.wrapT),C.push(T.wrapR||0),C.push(T.magFilter),C.push(T.minFilter),C.push(T.anisotropy),C.push(T.internalFormat),C.push(T.format),C.push(T.type),C.push(T.generateMipmaps),C.push(T.premultiplyAlpha),C.push(T.flipY),C.push(T.unpackAlignment),C.push(T.colorSpace),C.join()}function n(T,C){let b=$.get(T);if(T.isVideoTexture)g0(T);if(T.isRenderTargetTexture===!1&&T.version>0&&b.__version!==T.version){let e=T.image;if(e===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X0(b,T,C);return}}Q.bindTexture(J.TEXTURE_2D,b.__webglTexture,J.TEXTURE0+C)}function m(T,C){let b=$.get(T);if(T.version>0&&b.__version!==T.version){X0(b,T,C);return}Q.bindTexture(J.TEXTURE_2D_ARRAY,b.__webglTexture,J.TEXTURE0+C)}function r(T,C){let b=$.get(T);if(T.version>0&&b.__version!==T.version){X0(b,T,C);return}Q.bindTexture(J.TEXTURE_3D,b.__webglTexture,J.TEXTURE0+C)}function l(T,C){let b=$.get(T);if(T.version>0&&b.__version!==T.version){c(b,T,C);return}Q.bindTexture(J.TEXTURE_CUBE_MAP,b.__webglTexture,J.TEXTURE0+C)}let E0={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},D0={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},f0={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function d0(T,C){if(C.type===1015&&Z.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(T,J.TEXTURE_WRAP_S,E0[C.wrapS]),J.texParameteri(T,J.TEXTURE_WRAP_T,E0[C.wrapT]),T===J.TEXTURE_3D||T===J.TEXTURE_2D_ARRAY)J.texParameteri(T,J.TEXTURE_WRAP_R,E0[C.wrapR]);if(J.texParameteri(T,J.TEXTURE_MAG_FILTER,D0[C.magFilter]),J.texParameteri(T,J.TEXTURE_MIN_FILTER,D0[C.minFilter]),C.compareFunction)J.texParameteri(T,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(T,J.TEXTURE_COMPARE_FUNC,f0[C.compareFunction]);if(Z.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003)return;if(C.minFilter!==1005&&C.minFilter!==1008)return;if(C.type===1015&&Z.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||$.get(C).__currentAnisotropy){let b=Z.get("EXT_texture_filter_anisotropic");J.texParameterf(T,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,W.getMaxAnisotropy())),$.get(C).__currentAnisotropy=C.anisotropy}}}function a(T,C){let b=!1;if(T.__webglInit===void 0)T.__webglInit=!0,C.addEventListener("dispose",k);let e=C.source,Q0=U.get(e);if(Q0===void 0)Q0={},U.set(e,Q0);let i=p(C);if(i!==T.__cacheKey){if(Q0[i]===void 0)Q0[i]={texture:J.createTexture(),usedTimes:0},K.memory.textures++,b=!0;Q0[i].usedTimes++;let h0=Q0[T.__cacheKey];if(h0!==void 0){if(Q0[T.__cacheKey].usedTimes--,h0.usedTimes===0)z(C)}T.__cacheKey=i,T.__webglTexture=Q0[i].texture}return b}function X0(T,C,b){let e=J.TEXTURE_2D;if(C.isDataArrayTexture||C.isCompressedArrayTexture)e=J.TEXTURE_2D_ARRAY;if(C.isData3DTexture)e=J.TEXTURE_3D;let Q0=a(T,C),i=C.source;Q.bindTexture(e,T.__webglTexture,J.TEXTURE0+b);let h0=$.get(i);if(i.version!==h0.__version||Q0===!0){Q.activeTexture(J.TEXTURE0+b);let O0=J8.getPrimaries(J8.workingColorSpace),_0=C.colorSpace===""?null:J8.getPrimaries(C.colorSpace),m0=C.colorSpace===""||O0===_0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,m0);let V0=R(C.image,!1,W.maxTextureSize);V0=L0(C,V0);let C0=Y.convert(C.format,C.colorSpace),t0=Y.convert(C.type),u0=O(C.internalFormat,C0,t0,C.colorSpace,C.isVideoTexture);d0(e,C);let k0,c0=C.mipmaps,a0=C.isVideoTexture!==!0,R8=h0.__version===void 0||Q0===!0,j=i.dataReady,q0=A(C,V0);if(C.isDepthTexture){if(u0=L(C.format===1027,C.type),R8)if(a0)Q.texStorage2D(J.TEXTURE_2D,1,u0,V0.width,V0.height);else Q.texImage2D(J.TEXTURE_2D,0,u0,V0.width,V0.height,0,C0,t0,null)}else if(C.isDataTexture)if(c0.length>0){if(a0&&R8)Q.texStorage2D(J.TEXTURE_2D,q0,u0,c0[0].width,c0[0].height);for(let t=0,J0=c0.length;t<J0;t++)if(k0=c0[t],a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,t,0,0,k0.width,k0.height,C0,t0,k0.data)}else Q.texImage2D(J.TEXTURE_2D,t,u0,k0.width,k0.height,0,C0,t0,k0.data);C.generateMipmaps=!1}else if(a0){if(R8)Q.texStorage2D(J.TEXTURE_2D,q0,u0,V0.width,V0.height);if(j)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,V0.width,V0.height,C0,t0,V0.data)}else Q.texImage2D(J.TEXTURE_2D,0,u0,V0.width,V0.height,0,C0,t0,V0.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){if(a0&&R8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,q0,u0,c0[0].width,c0[0].height,V0.depth);for(let t=0,J0=c0.length;t<J0;t++)if(k0=c0[t],C.format!==1023)if(C0!==null)if(a0){if(j)if(C.layerUpdates.size>0){let B0=lQ(k0.width,k0.height,C.format,C.type);for(let M0 of C.layerUpdates){let i0=k0.data.subarray(M0*B0/k0.data.BYTES_PER_ELEMENT,(M0+1)*B0/k0.data.BYTES_PER_ELEMENT);Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,M0,k0.width,k0.height,1,C0,i0)}C.clearLayerUpdates()}else Q.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,0,k0.width,k0.height,V0.depth,C0,k0.data)}else Q.compressedTexImage3D(J.TEXTURE_2D_ARRAY,t,u0,k0.width,k0.height,V0.depth,0,k0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(a0){if(j)Q.texSubImage3D(J.TEXTURE_2D_ARRAY,t,0,0,0,k0.width,k0.height,V0.depth,C0,t0,k0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,t,u0,k0.width,k0.height,V0.depth,0,C0,t0,k0.data)}else{if(a0&&R8)Q.texStorage2D(J.TEXTURE_2D,q0,u0,c0[0].width,c0[0].height);for(let t=0,J0=c0.length;t<J0;t++)if(k0=c0[t],C.format!==1023)if(C0!==null)if(a0){if(j)Q.compressedTexSubImage2D(J.TEXTURE_2D,t,0,0,k0.width,k0.height,C0,k0.data)}else Q.compressedTexImage2D(J.TEXTURE_2D,t,u0,k0.width,k0.height,0,k0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,t,0,0,k0.width,k0.height,C0,t0,k0.data)}else Q.texImage2D(J.TEXTURE_2D,t,u0,k0.width,k0.height,0,C0,t0,k0.data)}else if(C.isDataArrayTexture)if(a0){if(R8)Q.texStorage3D(J.TEXTURE_2D_ARRAY,q0,u0,V0.width,V0.height,V0.depth);if(j)if(C.layerUpdates.size>0){let t=lQ(V0.width,V0.height,C.format,C.type);for(let J0 of C.layerUpdates){let B0=V0.data.subarray(J0*t/V0.data.BYTES_PER_ELEMENT,(J0+1)*t/V0.data.BYTES_PER_ELEMENT);Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,J0,V0.width,V0.height,1,C0,t0,B0)}C.clearLayerUpdates()}else Q.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,V0.width,V0.height,V0.depth,C0,t0,V0.data)}else Q.texImage3D(J.TEXTURE_2D_ARRAY,0,u0,V0.width,V0.height,V0.depth,0,C0,t0,V0.data);else if(C.isData3DTexture)if(a0){if(R8)Q.texStorage3D(J.TEXTURE_3D,q0,u0,V0.width,V0.height,V0.depth);if(j)Q.texSubImage3D(J.TEXTURE_3D,0,0,0,0,V0.width,V0.height,V0.depth,C0,t0,V0.data)}else Q.texImage3D(J.TEXTURE_3D,0,u0,V0.width,V0.height,V0.depth,0,C0,t0,V0.data);else if(C.isFramebufferTexture){if(R8)if(a0)Q.texStorage2D(J.TEXTURE_2D,q0,u0,V0.width,V0.height);else{let{width:t,height:J0}=V0;for(let B0=0;B0<q0;B0++)Q.texImage2D(J.TEXTURE_2D,B0,u0,t,J0,0,C0,t0,null),t>>=1,J0>>=1}}else if(c0.length>0){if(a0&&R8){let t=A0(c0[0]);Q.texStorage2D(J.TEXTURE_2D,q0,u0,t.width,t.height)}for(let t=0,J0=c0.length;t<J0;t++)if(k0=c0[t],a0){if(j)Q.texSubImage2D(J.TEXTURE_2D,t,0,0,C0,t0,k0)}else Q.texImage2D(J.TEXTURE_2D,t,u0,C0,t0,k0);C.generateMipmaps=!1}else if(a0){if(R8){let t=A0(V0);Q.texStorage2D(J.TEXTURE_2D,q0,u0,t.width,t.height)}if(j)Q.texSubImage2D(J.TEXTURE_2D,0,0,0,C0,t0,V0)}else Q.texImage2D(J.TEXTURE_2D,0,u0,C0,t0,V0);if(D(C))E(e);if(h0.__version=i.version,C.onUpdate)C.onUpdate(C)}T.__version=C.version}function c(T,C,b){if(C.image.length!==6)return;let e=a(T,C),Q0=C.source;Q.bindTexture(J.TEXTURE_CUBE_MAP,T.__webglTexture,J.TEXTURE0+b);let i=$.get(Q0);if(Q0.version!==i.__version||e===!0){Q.activeTexture(J.TEXTURE0+b);let h0=J8.getPrimaries(J8.workingColorSpace),O0=C.colorSpace===""?null:J8.getPrimaries(C.colorSpace),_0=C.colorSpace===""||h0===O0?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,C.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,C.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,_0);let m0=C.isCompressedTexture||C.image[0].isCompressedTexture,V0=C.image[0]&&C.image[0].isDataTexture,C0=[];for(let J0=0;J0<6;J0++){if(!m0&&!V0)C0[J0]=R(C.image[J0],!0,W.maxCubemapSize);else C0[J0]=V0?C.image[J0].image:C.image[J0];C0[J0]=L0(C,C0[J0])}let t0=C0[0],u0=Y.convert(C.format,C.colorSpace),k0=Y.convert(C.type),c0=O(C.internalFormat,u0,k0,C.colorSpace),a0=C.isVideoTexture!==!0,R8=i.__version===void 0||e===!0,j=Q0.dataReady,q0=A(C,t0);d0(J.TEXTURE_CUBE_MAP,C);let t;if(m0){if(a0&&R8)Q.texStorage2D(J.TEXTURE_CUBE_MAP,q0,c0,t0.width,t0.height);for(let J0=0;J0<6;J0++){t=C0[J0].mipmaps;for(let B0=0;B0<t.length;B0++){let M0=t[B0];if(C.format!==1023)if(u0!==null)if(a0){if(j)Q.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,0,0,M0.width,M0.height,u0,M0.data)}else Q.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,c0,M0.width,M0.height,0,M0.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,0,0,M0.width,M0.height,u0,k0,M0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0,c0,M0.width,M0.height,0,u0,k0,M0.data)}}}else{if(t=C.mipmaps,a0&&R8){if(t.length>0)q0++;let J0=A0(C0[0]);Q.texStorage2D(J.TEXTURE_CUBE_MAP,q0,c0,J0.width,J0.height)}for(let J0=0;J0<6;J0++)if(V0){if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,C0[J0].width,C0[J0].height,u0,k0,C0[J0].data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,c0,C0[J0].width,C0[J0].height,0,u0,k0,C0[J0].data);for(let B0=0;B0<t.length;B0++){let i0=t[B0].image[J0].image;if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,0,0,i0.width,i0.height,u0,k0,i0.data)}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,c0,i0.width,i0.height,0,u0,k0,i0.data)}}else{if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,0,0,u0,k0,C0[J0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,0,c0,u0,k0,C0[J0]);for(let B0=0;B0<t.length;B0++){let M0=t[B0];if(a0){if(j)Q.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,0,0,u0,k0,M0.image[J0])}else Q.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+J0,B0+1,c0,u0,k0,M0.image[J0])}}}if(D(C))E(J.TEXTURE_CUBE_MAP);if(i.__version=Q0.version,C.onUpdate)C.onUpdate(C)}T.__version=C.version}function $0(T,C,b,e,Q0,i){let h0=Y.convert(b.format,b.colorSpace),O0=Y.convert(b.type),_0=O(b.internalFormat,h0,O0,b.colorSpace),m0=$.get(C),V0=$.get(b);if(V0.__renderTarget=C,!m0.__hasExternalTextures){let C0=Math.max(1,C.width>>i),t0=Math.max(1,C.height>>i);if(Q0===J.TEXTURE_3D||Q0===J.TEXTURE_2D_ARRAY)Q.texImage3D(Q0,i,_0,C0,t0,C.depth,0,h0,O0,null);else Q.texImage2D(Q0,i,_0,C0,t0,0,h0,O0,null)}if(Q.bindFramebuffer(J.FRAMEBUFFER,T),Y0(C))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,e,Q0,V0.__webglTexture,0,I0(C));else if(Q0===J.TEXTURE_2D||Q0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&Q0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,e,Q0,V0.__webglTexture,i);Q.bindFramebuffer(J.FRAMEBUFFER,null)}function d(T,C,b){if(J.bindRenderbuffer(J.RENDERBUFFER,T),C.depthBuffer){let e=C.depthTexture,Q0=e&&e.isDepthTexture?e.type:null,i=L(C.stencilBuffer,Q0),h0=C.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,O0=I0(C);if(Y0(C))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,O0,i,C.width,C.height);else if(b)J.renderbufferStorageMultisample(J.RENDERBUFFER,O0,i,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,i,C.width,C.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,h0,J.RENDERBUFFER,T)}else{let e=C.textures;for(let Q0=0;Q0<e.length;Q0++){let i=e[Q0],h0=Y.convert(i.format,i.colorSpace),O0=Y.convert(i.type),_0=O(i.internalFormat,h0,O0,i.colorSpace),m0=I0(C);if(b&&Y0(C)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,m0,_0,C.width,C.height);else if(Y0(C))X.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,m0,_0,C.width,C.height);else J.renderbufferStorage(J.RENDERBUFFER,_0,C.width,C.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function K0(T,C){if(C&&C.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Q.bindFramebuffer(J.FRAMEBUFFER,T),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e=$.get(C.depthTexture);if(e.__renderTarget=C,!e.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0;n(C.depthTexture,0);let Q0=e.__webglTexture,i=I0(C);if(C.depthTexture.format===1026)if(Y0(C))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,Q0,0);else if(C.depthTexture.format===1027)if(Y0(C))X.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0,i);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,Q0,0);else throw Error("Unknown depthTexture format")}function W0(T){let C=$.get(T),b=T.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==T.depthTexture){let e=T.depthTexture;if(C.__depthDisposeCallback)C.__depthDisposeCallback();if(e){let Q0=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,e.removeEventListener("dispose",Q0)};e.addEventListener("dispose",Q0),C.__depthDisposeCallback=Q0}C.__boundDepthTexture=e}if(T.depthTexture&&!C.__autoAllocateDepthBuffer){if(b)throw Error("target.depthTexture not supported in Cube render targets");K0(C.__webglFramebuffer,T)}else if(b){C.__webglDepthbuffer=[];for(let e=0;e<6;e++)if(Q.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer[e]),C.__webglDepthbuffer[e]===void 0)C.__webglDepthbuffer[e]=J.createRenderbuffer(),d(C.__webglDepthbuffer[e],T,!1);else{let Q0=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,i=C.__webglDepthbuffer[e];J.bindRenderbuffer(J.RENDERBUFFER,i),J.framebufferRenderbuffer(J.FRAMEBUFFER,Q0,J.RENDERBUFFER,i)}}else if(Q.bindFramebuffer(J.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=J.createRenderbuffer(),d(C.__webglDepthbuffer,T,!1);else{let e=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,Q0=C.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,Q0),J.framebufferRenderbuffer(J.FRAMEBUFFER,e,J.RENDERBUFFER,Q0)}Q.bindFramebuffer(J.FRAMEBUFFER,null)}function w0(T,C,b){let e=$.get(T);if(C!==void 0)$0(e.__webglFramebuffer,T,T.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(b!==void 0)W0(T)}function s(T){let C=T.texture,b=$.get(T),e=$.get(C);T.addEventListener("dispose",B);let Q0=T.textures,i=T.isWebGLCubeRenderTarget===!0,h0=Q0.length>1;if(!h0){if(e.__webglTexture===void 0)e.__webglTexture=J.createTexture();e.__version=C.version,K.memory.textures++}if(i){b.__webglFramebuffer=[];for(let O0=0;O0<6;O0++)if(C.mipmaps&&C.mipmaps.length>0){b.__webglFramebuffer[O0]=[];for(let _0=0;_0<C.mipmaps.length;_0++)b.__webglFramebuffer[O0][_0]=J.createFramebuffer()}else b.__webglFramebuffer[O0]=J.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){b.__webglFramebuffer=[];for(let O0=0;O0<C.mipmaps.length;O0++)b.__webglFramebuffer[O0]=J.createFramebuffer()}else b.__webglFramebuffer=J.createFramebuffer();if(h0)for(let O0=0,_0=Q0.length;O0<_0;O0++){let m0=$.get(Q0[O0]);if(m0.__webglTexture===void 0)m0.__webglTexture=J.createTexture(),K.memory.textures++}if(T.samples>0&&Y0(T)===!1){b.__webglMultisampledFramebuffer=J.createFramebuffer(),b.__webglColorRenderbuffer=[],Q.bindFramebuffer(J.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let O0=0;O0<Q0.length;O0++){let _0=Q0[O0];b.__webglColorRenderbuffer[O0]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,b.__webglColorRenderbuffer[O0]);let m0=Y.convert(_0.format,_0.colorSpace),V0=Y.convert(_0.type),C0=O(_0.internalFormat,m0,V0,_0.colorSpace,T.isXRRenderTarget===!0),t0=I0(T);J.renderbufferStorageMultisample(J.RENDERBUFFER,t0,C0,T.width,T.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,b.__webglColorRenderbuffer[O0])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),T.depthBuffer)b.__webglDepthRenderbuffer=J.createRenderbuffer(),d(b.__webglDepthRenderbuffer,T,!0);Q.bindFramebuffer(J.FRAMEBUFFER,null)}}if(i){Q.bindTexture(J.TEXTURE_CUBE_MAP,e.__webglTexture),d0(J.TEXTURE_CUBE_MAP,C);for(let O0=0;O0<6;O0++)if(C.mipmaps&&C.mipmaps.length>0)for(let _0=0;_0<C.mipmaps.length;_0++)$0(b.__webglFramebuffer[O0][_0],T,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,_0);else $0(b.__webglFramebuffer[O0],T,C,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+O0,0);if(D(C))E(J.TEXTURE_CUBE_MAP);Q.unbindTexture()}else if(h0){for(let O0=0,_0=Q0.length;O0<_0;O0++){let m0=Q0[O0],V0=$.get(m0);if(Q.bindTexture(J.TEXTURE_2D,V0.__webglTexture),d0(J.TEXTURE_2D,m0),$0(b.__webglFramebuffer,T,m0,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,0),D(m0))E(J.TEXTURE_2D)}Q.unbindTexture()}else{let O0=J.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)O0=T.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Q.bindTexture(O0,e.__webglTexture),d0(O0,C),C.mipmaps&&C.mipmaps.length>0)for(let _0=0;_0<C.mipmaps.length;_0++)$0(b.__webglFramebuffer[_0],T,C,J.COLOR_ATTACHMENT0,O0,_0);else $0(b.__webglFramebuffer,T,C,J.COLOR_ATTACHMENT0,O0,0);if(D(C))E(O0);Q.unbindTexture()}if(T.depthBuffer)W0(T)}function Z0(T){let C=T.textures;for(let b=0,e=C.length;b<e;b++){let Q0=C[b];if(D(Q0)){let i=M(T),h0=$.get(Q0).__webglTexture;Q.bindTexture(i,h0),E(i),Q.unbindTexture()}}}let I=[],R0=[];function U0(T){if(T.samples>0){if(Y0(T)===!1){let{textures:C,width:b,height:e}=T,Q0=J.COLOR_BUFFER_BIT,i=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,h0=$.get(T),O0=C.length>1;if(O0)for(let _0=0;_0<C.length;_0++)Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.RENDERBUFFER,null),Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.TEXTURE_2D,null,0);Q.bindFramebuffer(J.READ_FRAMEBUFFER,h0.__webglMultisampledFramebuffer),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,h0.__webglFramebuffer);for(let _0=0;_0<C.length;_0++){if(T.resolveDepthBuffer){if(T.depthBuffer)Q0|=J.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)Q0|=J.STENCIL_BUFFER_BIT}if(O0){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,h0.__webglColorRenderbuffer[_0]);let m0=$.get(C[_0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,m0,0)}if(J.blitFramebuffer(0,0,b,e,0,0,b,e,Q0,J.NEAREST),H===!0){if(I.length=0,R0.length=0,I.push(J.COLOR_ATTACHMENT0+_0),T.depthBuffer&&T.resolveDepthBuffer===!1)I.push(i),R0.push(i),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,R0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,I)}}if(Q.bindFramebuffer(J.READ_FRAMEBUFFER,null),Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),O0)for(let _0=0;_0<C.length;_0++){Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.RENDERBUFFER,h0.__webglColorRenderbuffer[_0]);let m0=$.get(C[_0]).__webglTexture;Q.bindFramebuffer(J.FRAMEBUFFER,h0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+_0,J.TEXTURE_2D,m0,0)}Q.bindFramebuffer(J.DRAW_FRAMEBUFFER,h0.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&H){let C=T.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[C])}}}function I0(T){return Math.min(W.maxSamples,T.samples)}function Y0(T){let C=$.get(T);return T.samples>0&&Z.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function g0(T){let C=K.render.frame;if(G.get(T)!==C)G.set(T,C),T.update()}function L0(T,C){let{colorSpace:b,format:e,type:Q0}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return C;if(b!=="srgb-linear"&&b!=="")if(J8.getTransfer(b)==="srgb"){if(e!==1023||Q0!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",b);return C}function A0(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)q.width=T.naturalWidth||T.width,q.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)q.width=T.displayWidth,q.height=T.displayHeight;else q.width=T.width,q.height=T.height;return q}this.allocateTextureUnit=h,this.resetTextureUnits=x,this.setTexture2D=n,this.setTexture2DArray=m,this.setTexture3D=r,this.setTextureCube=l,this.rebindTextures=w0,this.setupRenderTarget=s,this.updateRenderTargetMipmap=Z0,this.updateMultisampleRenderTarget=U0,this.setupDepthRenderbuffer=W0,this.setupFrameBufferTexture=$0,this.useMultisampledRTT=Y0}function ZH(J,Z){function Q($,W=""){let Y,K=J8.getTransfer(W);if($===1009)return J.UNSIGNED_BYTE;if($===1017)return J.UNSIGNED_SHORT_4_4_4_4;if($===1018)return J.UNSIGNED_SHORT_5_5_5_1;if($===35902)return J.UNSIGNED_INT_5_9_9_9_REV;if($===1010)return J.BYTE;if($===1011)return J.SHORT;if($===1012)return J.UNSIGNED_SHORT;if($===1013)return J.INT;if($===1014)return J.UNSIGNED_INT;if($===1015)return J.FLOAT;if($===1016)return J.HALF_FLOAT;if($===1021)return J.ALPHA;if($===1022)return J.RGB;if($===1023)return J.RGBA;if($===1024)return J.LUMINANCE;if($===1025)return J.LUMINANCE_ALPHA;if($===1026)return J.DEPTH_COMPONENT;if($===1027)return J.DEPTH_STENCIL;if($===1028)return J.RED;if($===1029)return J.RED_INTEGER;if($===1030)return J.RG;if($===1031)return J.RG_INTEGER;if($===1033)return J.RGBA_INTEGER;if($===33776||$===33777||$===33778||$===33779)if(K==="srgb")if(Y=Z.get("WEBGL_compressed_texture_s3tc_srgb"),Y!==null){if($===33776)return Y.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Y=Z.get("WEBGL_compressed_texture_s3tc"),Y!==null){if($===33776)return Y.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===33777)return Y.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===33778)return Y.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===33779)return Y.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===35840||$===35841||$===35842||$===35843)if(Y=Z.get("WEBGL_compressed_texture_pvrtc"),Y!==null){if($===35840)return Y.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===35841)return Y.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===35842)return Y.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===35843)return Y.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===36196||$===37492||$===37496)if(Y=Z.get("WEBGL_compressed_texture_etc"),Y!==null){if($===36196||$===37492)return K==="srgb"?Y.COMPRESSED_SRGB8_ETC2:Y.COMPRESSED_RGB8_ETC2;if($===37496)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Y.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===37808||$===37809||$===37810||$===37811||$===37812||$===37813||$===37814||$===37815||$===37816||$===37817||$===37818||$===37819||$===37820||$===37821)if(Y=Z.get("WEBGL_compressed_texture_astc"),Y!==null){if($===37808)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Y.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===37809)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Y.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===37810)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Y.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===37811)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Y.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===37812)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Y.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===37813)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Y.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===37814)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Y.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===37815)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Y.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===37816)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Y.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===37817)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Y.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===37818)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Y.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===37819)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Y.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===37820)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Y.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===37821)return K==="srgb"?Y.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Y.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===36492||$===36494||$===36495)if(Y=Z.get("EXT_texture_compression_bptc"),Y!==null){if($===36492)return K==="srgb"?Y.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Y.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===36494)return Y.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===36495)return Y.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===36283||$===36284||$===36285||$===36286)if(Y=Z.get("EXT_texture_compression_rgtc"),Y!==null){if($===36492)return Y.COMPRESSED_RED_RGTC1_EXT;if($===36284)return Y.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===36285)return Y.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===36286)return Y.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if($===1020)return J.UNSIGNED_INT_24_8;return J[$]!==void 0?J[$]:null}return{convert:Q}}class p$ extends d8{constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class b0 extends N8{constructor(){super();this.isGroup=!0,this.type="Group"}}var QH={type:"move"};class y7{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new b0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new b0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new b0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Z=this._hand;if(Z)for(let Q of J.hand.values())this._getHandJoint(Z,Q)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Z,Q){let $=null,W=null,Y=null,K=this._targetRay,X=this._grip,H=this._hand;if(J&&Z.session.visibilityState!=="visible-blurred"){if(H&&J.hand){Y=!0;for(let N of J.hand.values()){let R=Z.getJointPose(N,Q),D=this._getHandJoint(H,N);if(R!==null)D.matrix.fromArray(R.transform.matrix),D.matrix.decompose(D.position,D.rotation,D.scale),D.matrixWorldNeedsUpdate=!0,D.jointRadius=R.radius;D.visible=R!==null}let q=H.joints["index-finger-tip"],G=H.joints["thumb-tip"],V=q.position.distanceTo(G.position),U=0.02,F=0.005;if(H.inputState.pinching&&V>U+F)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&V<=U-F)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(X!==null&&J.gripSpace){if(W=Z.getPose(J.gripSpace,Q),W!==null){if(X.matrix.fromArray(W.transform.matrix),X.matrix.decompose(X.position,X.rotation,X.scale),X.matrixWorldNeedsUpdate=!0,W.linearVelocity)X.hasLinearVelocity=!0,X.linearVelocity.copy(W.linearVelocity);else X.hasLinearVelocity=!1;if(W.angularVelocity)X.hasAngularVelocity=!0,X.angularVelocity.copy(W.angularVelocity);else X.hasAngularVelocity=!1}}if(K!==null){if($=Z.getPose(J.targetRaySpace,Q),$===null&&W!==null)$=W;if($!==null){if(K.matrix.fromArray($.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,$.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy($.linearVelocity);else K.hasLinearVelocity=!1;if($.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy($.angularVelocity);else K.hasAngularVelocity=!1;this.dispatchEvent(QH)}}}if(K!==null)K.visible=$!==null;if(X!==null)X.visible=W!==null;if(H!==null)H.visible=Y!==null;return this}_getHandJoint(J,Z){if(J.joints[Z.jointName]===void 0){let Q=new b0;Q.matrixAutoUpdate=!1,Q.visible=!1,J.joints[Z.jointName]=Q,J.add(Q)}return J.joints[Z.jointName]}}var $H=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WH=`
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

}`;class g${constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Z,Q){if(this.texture===null){let $=new h8,W=J.properties.get($);if(W.__webglTexture=Z.texture,Z.depthNear!=Q.depthNear||Z.depthFar!=Q.depthFar)this.depthNear=Z.depthNear,this.depthFar=Z.depthFar;this.texture=$}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Z=J.cameras[0].viewport,Q=new _8({vertexShader:$H,fragmentShader:WH,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Z.z},depthHeight:{value:Z.w}}});this.mesh=new H0(new h5(20,20),Q)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u$ extends R6{constructor(J,Z){super();let Q=this,$=null,W=1,Y=null,K="local-floor",X=1,H=null,q=null,G=null,V=null,U=null,F=null,N=new g$,R=Z.getContextAttributes(),D=null,E=null,M=[],O=[],L=new o,A=null,k=new d8;k.viewport=new G8;let B=new d8;B.viewport=new G8;let S=[k,B],z=new p$,_=null,v=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(a){let X0=M[a];if(X0===void 0)X0=new y7,M[a]=X0;return X0.getTargetRaySpace()},this.getControllerGrip=function(a){let X0=M[a];if(X0===void 0)X0=new y7,M[a]=X0;return X0.getGripSpace()},this.getHand=function(a){let X0=M[a];if(X0===void 0)X0=new y7,M[a]=X0;return X0.getHandSpace()};function x(a){let X0=O.indexOf(a.inputSource);if(X0===-1)return;let c=M[X0];if(c!==void 0)c.update(a.inputSource,a.frame,H||Y),c.dispatchEvent({type:a.type,data:a.inputSource})}function h(){$.removeEventListener("select",x),$.removeEventListener("selectstart",x),$.removeEventListener("selectend",x),$.removeEventListener("squeeze",x),$.removeEventListener("squeezestart",x),$.removeEventListener("squeezeend",x),$.removeEventListener("end",h),$.removeEventListener("inputsourceschange",p);for(let a=0;a<M.length;a++){let X0=O[a];if(X0===null)continue;O[a]=null,M[a].disconnect(X0)}_=null,v=null,N.reset(),J.setRenderTarget(D),U=null,V=null,G=null,$=null,E=null,d0.stop(),Q.isPresenting=!1,J.setPixelRatio(A),J.setSize(L.width,L.height,!1),Q.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(a){if(W=a,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(a){if(K=a,Q.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||Y},this.setReferenceSpace=function(a){H=a},this.getBaseLayer=function(){return V!==null?V:U},this.getBinding=function(){return G},this.getFrame=function(){return F},this.getSession=function(){return $},this.setSession=async function(a){if($=a,$!==null){if(D=J.getRenderTarget(),$.addEventListener("select",x),$.addEventListener("selectstart",x),$.addEventListener("selectend",x),$.addEventListener("squeeze",x),$.addEventListener("squeezestart",x),$.addEventListener("squeezeend",x),$.addEventListener("end",h),$.addEventListener("inputsourceschange",p),R.xrCompatible!==!0)await Z.makeXRCompatible();if(A=J.getPixelRatio(),J.getSize(L),$.renderState.layers===void 0){let X0={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:W};U=new XRWebGLLayer($,Z,X0),$.updateRenderState({baseLayer:U}),J.setPixelRatio(1),J.setSize(U.framebufferWidth,U.framebufferHeight,!1),E=new b8(U.framebufferWidth,U.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:R.stencil})}else{let X0=null,c=null,$0=null;if(R.depth)$0=R.stencil?Z.DEPTH24_STENCIL8:Z.DEPTH_COMPONENT24,X0=R.stencil?1027:1026,c=R.stencil?1020:1014;let d={colorFormat:Z.RGBA8,depthFormat:$0,scaleFactor:W};G=new XRWebGLBinding($,Z),V=G.createProjectionLayer(d),$.updateRenderState({layers:[V]}),J.setPixelRatio(1),J.setSize(V.textureWidth,V.textureHeight,!1),E=new b8(V.textureWidth,V.textureHeight,{format:1023,type:1009,depthTexture:new HZ(V.textureWidth,V.textureHeight,c,void 0,void 0,void 0,void 0,void 0,void 0,X0),stencilBuffer:R.stencil,colorSpace:J.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:V.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(X),H=null,Y=await $.requestReferenceSpace(K),d0.setContext($),d0.start(),Q.isPresenting=!0,Q.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if($!==null)return $.environmentBlendMode},this.getDepthTexture=function(){return N.getDepthTexture()};function p(a){for(let X0=0;X0<a.removed.length;X0++){let c=a.removed[X0],$0=O.indexOf(c);if($0>=0)O[$0]=null,M[$0].disconnect(c)}for(let X0=0;X0<a.added.length;X0++){let c=a.added[X0],$0=O.indexOf(c);if($0===-1){for(let K0=0;K0<M.length;K0++)if(K0>=O.length){O.push(c),$0=K0;break}else if(O[K0]===null){O[K0]=c,$0=K0;break}if($0===-1)break}let d=M[$0];if(d)d.connect(c)}}let n=new w,m=new w;function r(a,X0,c){n.setFromMatrixPosition(X0.matrixWorld),m.setFromMatrixPosition(c.matrixWorld);let $0=n.distanceTo(m),d=X0.projectionMatrix.elements,K0=c.projectionMatrix.elements,W0=d[14]/(d[10]-1),w0=d[14]/(d[10]+1),s=(d[9]+1)/d[5],Z0=(d[9]-1)/d[5],I=(d[8]-1)/d[0],R0=(K0[8]+1)/K0[0],U0=W0*I,I0=W0*R0,Y0=$0/(-I+R0),g0=Y0*-I;if(X0.matrixWorld.decompose(a.position,a.quaternion,a.scale),a.translateX(g0),a.translateZ(Y0),a.matrixWorld.compose(a.position,a.quaternion,a.scale),a.matrixWorldInverse.copy(a.matrixWorld).invert(),d[10]===-1)a.projectionMatrix.copy(X0.projectionMatrix),a.projectionMatrixInverse.copy(X0.projectionMatrixInverse);else{let L0=W0+Y0,A0=w0+Y0,T=U0-g0,C=I0+($0-g0),b=s*w0/A0*L0,e=Z0*w0/A0*L0;a.projectionMatrix.makePerspective(T,C,b,e,L0,A0),a.projectionMatrixInverse.copy(a.projectionMatrix).invert()}}function l(a,X0){if(X0===null)a.matrixWorld.copy(a.matrix);else a.matrixWorld.multiplyMatrices(X0.matrixWorld,a.matrix);a.matrixWorldInverse.copy(a.matrixWorld).invert()}this.updateCamera=function(a){if($===null)return;let{near:X0,far:c}=a;if(N.texture!==null){if(N.depthNear>0)X0=N.depthNear;if(N.depthFar>0)c=N.depthFar}if(z.near=B.near=k.near=X0,z.far=B.far=k.far=c,_!==z.near||v!==z.far)$.updateRenderState({depthNear:z.near,depthFar:z.far}),_=z.near,v=z.far;k.layers.mask=a.layers.mask|2,B.layers.mask=a.layers.mask|4,z.layers.mask=k.layers.mask|B.layers.mask;let $0=a.parent,d=z.cameras;l(z,$0);for(let K0=0;K0<d.length;K0++)l(d[K0],$0);if(d.length===2)r(z,k,B);else z.projectionMatrix.copy(k.projectionMatrix);E0(a,z,$0)};function E0(a,X0,c){if(c===null)a.matrix.copy(X0.matrixWorld);else a.matrix.copy(c.matrixWorld),a.matrix.invert(),a.matrix.multiply(X0.matrixWorld);if(a.matrix.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(!0),a.projectionMatrix.copy(X0.projectionMatrix),a.projectionMatrixInverse.copy(X0.projectionMatrixInverse),a.isPerspectiveCamera)a.fov=v9*2*Math.atan(1/a.projectionMatrix.elements[5]),a.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(V===null&&U===null)return;return X},this.setFoveation=function(a){if(X=a,V!==null)V.fixedFoveation=a;if(U!==null&&U.fixedFoveation!==void 0)U.fixedFoveation=a},this.hasDepthSensing=function(){return N.texture!==null},this.getDepthSensingMesh=function(){return N.getMesh(z)};let D0=null;function f0(a,X0){if(q=X0.getViewerPose(H||Y),F=X0,q!==null){let c=q.views;if(U!==null)J.setRenderTargetFramebuffer(E,U.framebuffer),J.setRenderTarget(E);let $0=!1;if(c.length!==z.cameras.length)z.cameras.length=0,$0=!0;for(let K0=0;K0<c.length;K0++){let W0=c[K0],w0=null;if(U!==null)w0=U.getViewport(W0);else{let Z0=G.getViewSubImage(V,W0);if(w0=Z0.viewport,K0===0)J.setRenderTargetTextures(E,Z0.colorTexture,V.ignoreDepthValues?void 0:Z0.depthStencilTexture),J.setRenderTarget(E)}let s=S[K0];if(s===void 0)s=new d8,s.layers.enable(K0),s.viewport=new G8,S[K0]=s;if(s.matrix.fromArray(W0.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(W0.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(w0.x,w0.y,w0.width,w0.height),K0===0)z.matrix.copy(s.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if($0===!0)z.cameras.push(s)}let d=$.enabledFeatures;if(d&&d.includes("depth-sensing")){let K0=G.getDepthInformation(c[0]);if(K0&&K0.isValid&&K0.texture)N.init(J,K0,$.renderState)}}for(let c=0;c<M.length;c++){let $0=O[c],d=M[c];if($0!==null&&d!==void 0)d.update($0,X0,H||Y)}if(D0)D0(a,X0);if(X0.detectedPlanes)Q.dispatchEvent({type:"planesdetected",data:X0});F=null}let d0=new A$;d0.setAnimationLoop(f0),this.setAnimationLoop=function(a){D0=a},this.dispose=function(){}}}var E6=new _5,YH=new X8;function KH(J,Z){function Q(D,E){if(D.matrixAutoUpdate===!0)D.updateMatrix();E.value.copy(D.matrix)}function $(D,E){if(E.color.getRGB(D.fogColor.value,C$(J)),E.isFog)D.fogNear.value=E.near,D.fogFar.value=E.far;else if(E.isFogExp2)D.fogDensity.value=E.density}function W(D,E,M,O,L){if(E.isMeshBasicMaterial)Y(D,E);else if(E.isMeshLambertMaterial)Y(D,E);else if(E.isMeshToonMaterial)Y(D,E),V(D,E);else if(E.isMeshPhongMaterial)Y(D,E),G(D,E);else if(E.isMeshStandardMaterial){if(Y(D,E),U(D,E),E.isMeshPhysicalMaterial)F(D,E,L)}else if(E.isMeshMatcapMaterial)Y(D,E),N(D,E);else if(E.isMeshDepthMaterial)Y(D,E);else if(E.isMeshDistanceMaterial)Y(D,E),R(D,E);else if(E.isMeshNormalMaterial)Y(D,E);else if(E.isLineBasicMaterial){if(K(D,E),E.isLineDashedMaterial)X(D,E)}else if(E.isPointsMaterial)H(D,E,M,O);else if(E.isSpriteMaterial)q(D,E);else if(E.isShadowMaterial)D.color.value.copy(E.color),D.opacity.value=E.opacity;else if(E.isShaderMaterial)E.uniformsNeedUpdate=!1}function Y(D,E){if(D.opacity.value=E.opacity,E.color)D.diffuse.value.copy(E.color);if(E.emissive)D.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity);if(E.map)D.map.value=E.map,Q(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,Q(E.alphaMap,D.alphaMapTransform);if(E.bumpMap){if(D.bumpMap.value=E.bumpMap,Q(E.bumpMap,D.bumpMapTransform),D.bumpScale.value=E.bumpScale,E.side===1)D.bumpScale.value*=-1}if(E.normalMap){if(D.normalMap.value=E.normalMap,Q(E.normalMap,D.normalMapTransform),D.normalScale.value.copy(E.normalScale),E.side===1)D.normalScale.value.negate()}if(E.displacementMap)D.displacementMap.value=E.displacementMap,Q(E.displacementMap,D.displacementMapTransform),D.displacementScale.value=E.displacementScale,D.displacementBias.value=E.displacementBias;if(E.emissiveMap)D.emissiveMap.value=E.emissiveMap,Q(E.emissiveMap,D.emissiveMapTransform);if(E.specularMap)D.specularMap.value=E.specularMap,Q(E.specularMap,D.specularMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest;let M=Z.get(E),O=M.envMap,L=M.envMapRotation;if(O){if(D.envMap.value=O,E6.copy(L),E6.x*=-1,E6.y*=-1,E6.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1)E6.y*=-1,E6.z*=-1;D.envMapRotation.value.setFromMatrix4(YH.makeRotationFromEuler(E6)),D.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,D.reflectivity.value=E.reflectivity,D.ior.value=E.ior,D.refractionRatio.value=E.refractionRatio}if(E.lightMap)D.lightMap.value=E.lightMap,D.lightMapIntensity.value=E.lightMapIntensity,Q(E.lightMap,D.lightMapTransform);if(E.aoMap)D.aoMap.value=E.aoMap,D.aoMapIntensity.value=E.aoMapIntensity,Q(E.aoMap,D.aoMapTransform)}function K(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,E.map)D.map.value=E.map,Q(E.map,D.mapTransform)}function X(D,E){D.dashSize.value=E.dashSize,D.totalSize.value=E.dashSize+E.gapSize,D.scale.value=E.scale}function H(D,E,M,O){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.size.value=E.size*M,D.scale.value=O*0.5,E.map)D.map.value=E.map,Q(E.map,D.uvTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,Q(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function q(D,E){if(D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.rotation.value=E.rotation,E.map)D.map.value=E.map,Q(E.map,D.mapTransform);if(E.alphaMap)D.alphaMap.value=E.alphaMap,Q(E.alphaMap,D.alphaMapTransform);if(E.alphaTest>0)D.alphaTest.value=E.alphaTest}function G(D,E){D.specular.value.copy(E.specular),D.shininess.value=Math.max(E.shininess,0.0001)}function V(D,E){if(E.gradientMap)D.gradientMap.value=E.gradientMap}function U(D,E){if(D.metalness.value=E.metalness,E.metalnessMap)D.metalnessMap.value=E.metalnessMap,Q(E.metalnessMap,D.metalnessMapTransform);if(D.roughness.value=E.roughness,E.roughnessMap)D.roughnessMap.value=E.roughnessMap,Q(E.roughnessMap,D.roughnessMapTransform);if(E.envMap)D.envMapIntensity.value=E.envMapIntensity}function F(D,E,M){if(D.ior.value=E.ior,E.sheen>0){if(D.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),D.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap)D.sheenColorMap.value=E.sheenColorMap,Q(E.sheenColorMap,D.sheenColorMapTransform);if(E.sheenRoughnessMap)D.sheenRoughnessMap.value=E.sheenRoughnessMap,Q(E.sheenRoughnessMap,D.sheenRoughnessMapTransform)}if(E.clearcoat>0){if(D.clearcoat.value=E.clearcoat,D.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap)D.clearcoatMap.value=E.clearcoatMap,Q(E.clearcoatMap,D.clearcoatMapTransform);if(E.clearcoatRoughnessMap)D.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,Q(E.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform);if(E.clearcoatNormalMap){if(D.clearcoatNormalMap.value=E.clearcoatNormalMap,Q(E.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===1)D.clearcoatNormalScale.value.negate()}}if(E.dispersion>0)D.dispersion.value=E.dispersion;if(E.iridescence>0){if(D.iridescence.value=E.iridescence,D.iridescenceIOR.value=E.iridescenceIOR,D.iridescenceThicknessMinimum.value=E.iridescenceThicknessRange[0],D.iridescenceThicknessMaximum.value=E.iridescenceThicknessRange[1],E.iridescenceMap)D.iridescenceMap.value=E.iridescenceMap,Q(E.iridescenceMap,D.iridescenceMapTransform);if(E.iridescenceThicknessMap)D.iridescenceThicknessMap.value=E.iridescenceThicknessMap,Q(E.iridescenceThicknessMap,D.iridescenceThicknessMapTransform)}if(E.transmission>0){if(D.transmission.value=E.transmission,D.transmissionSamplerMap.value=M.texture,D.transmissionSamplerSize.value.set(M.width,M.height),E.transmissionMap)D.transmissionMap.value=E.transmissionMap,Q(E.transmissionMap,D.transmissionMapTransform);if(D.thickness.value=E.thickness,E.thicknessMap)D.thicknessMap.value=E.thicknessMap,Q(E.thicknessMap,D.thicknessMapTransform);D.attenuationDistance.value=E.attenuationDistance,D.attenuationColor.value.copy(E.attenuationColor)}if(E.anisotropy>0){if(D.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap)D.anisotropyMap.value=E.anisotropyMap,Q(E.anisotropyMap,D.anisotropyMapTransform)}if(D.specularIntensity.value=E.specularIntensity,D.specularColor.value.copy(E.specularColor),E.specularColorMap)D.specularColorMap.value=E.specularColorMap,Q(E.specularColorMap,D.specularColorMapTransform);if(E.specularIntensityMap)D.specularIntensityMap.value=E.specularIntensityMap,Q(E.specularIntensityMap,D.specularIntensityMapTransform)}function N(D,E){if(E.matcap)D.matcap.value=E.matcap}function R(D,E){let M=Z.get(E).light;D.referencePosition.value.setFromMatrixPosition(M.matrixWorld),D.nearDistance.value=M.shadow.camera.near,D.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:W}}function XH(J,Z,Q,$){let W={},Y={},K=[],X=J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS);function H(M,O){let L=O.program;$.uniformBlockBinding(M,L)}function q(M,O){let L=W[M.id];if(L===void 0)N(M),L=G(M),W[M.id]=L,M.addEventListener("dispose",D);let A=O.program;$.updateUBOMapping(M,A);let k=Z.render.frame;if(Y[M.id]!==k)U(M),Y[M.id]=k}function G(M){let O=V();M.__bindingPointIndex=O;let L=J.createBuffer(),A=M.__size,k=M.usage;return J.bindBuffer(J.UNIFORM_BUFFER,L),J.bufferData(J.UNIFORM_BUFFER,A,k),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,O,L),L}function V(){for(let M=0;M<X;M++)if(K.indexOf(M)===-1)return K.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function U(M){let O=W[M.id],L=M.uniforms,A=M.__cache;J.bindBuffer(J.UNIFORM_BUFFER,O);for(let k=0,B=L.length;k<B;k++){let S=Array.isArray(L[k])?L[k]:[L[k]];for(let z=0,_=S.length;z<_;z++){let v=S[z];if(F(v,k,z,A)===!0){let x=v.__offset,h=Array.isArray(v.value)?v.value:[v.value],p=0;for(let n=0;n<h.length;n++){let m=h[n],r=R(m);if(typeof m==="number"||typeof m==="boolean")v.__data[0]=m,J.bufferSubData(J.UNIFORM_BUFFER,x+p,v.__data);else if(m.isMatrix3)v.__data[0]=m.elements[0],v.__data[1]=m.elements[1],v.__data[2]=m.elements[2],v.__data[3]=0,v.__data[4]=m.elements[3],v.__data[5]=m.elements[4],v.__data[6]=m.elements[5],v.__data[7]=0,v.__data[8]=m.elements[6],v.__data[9]=m.elements[7],v.__data[10]=m.elements[8],v.__data[11]=0;else m.toArray(v.__data,p),p+=r.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,x,v.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(M,O,L,A){let k=M.value,B=O+"_"+L;if(A[B]===void 0){if(typeof k==="number"||typeof k==="boolean")A[B]=k;else A[B]=k.clone();return!0}else{let S=A[B];if(typeof k==="number"||typeof k==="boolean"){if(S!==k)return A[B]=k,!0}else if(S.equals(k)===!1)return S.copy(k),!0}return!1}function N(M){let O=M.uniforms,L=0,A=16;for(let B=0,S=O.length;B<S;B++){let z=Array.isArray(O[B])?O[B]:[O[B]];for(let _=0,v=z.length;_<v;_++){let x=z[_],h=Array.isArray(x.value)?x.value:[x.value];for(let p=0,n=h.length;p<n;p++){let m=h[p],r=R(m),l=L%A,E0=l%r.boundary,D0=l+E0;if(L+=E0,D0!==0&&A-D0<r.storage)L+=A-D0;x.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),x.__offset=L,L+=r.storage}}}let k=L%A;if(k>0)L+=A-k;return M.__size=L,M.__cache={},this}function R(M){let O={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")O.boundary=4,O.storage=4;else if(M.isVector2)O.boundary=8,O.storage=8;else if(M.isVector3||M.isColor)O.boundary=16,O.storage=12;else if(M.isVector4)O.boundary=16,O.storage=16;else if(M.isMatrix3)O.boundary=48,O.storage=48;else if(M.isMatrix4)O.boundary=64,O.storage=64;else if(M.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M);return O}function D(M){let O=M.target;O.removeEventListener("dispose",D);let L=K.indexOf(O.__bindingPointIndex);K.splice(L,1),J.deleteBuffer(W[O.id]),delete W[O.id],delete Y[O.id]}function E(){for(let M in W)J.deleteBuffer(W[M]);K=[],W={},Y={}}return{bind:H,update:q,dispose:E}}class qZ{constructor(J={}){let{canvas:Z=V4(),context:Q=null,depth:$=!0,stencil:W=!1,alpha:Y=!1,antialias:K=!1,premultipliedAlpha:X=!0,preserveDrawingBuffer:H=!1,powerPreference:q="default",failIfMajorPerformanceCaveat:G=!1,reverseDepthBuffer:V=!1}=J;this.isWebGLRenderer=!0;let U;if(Q!==null){if(typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=Q.getContextAttributes().alpha}else U=Y;let F=new Uint32Array(4),N=new Int32Array(4),R=null,D=null,E=[],M=[];this.domElement=Z,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1;let O=this,L=!1,A=0,k=0,B=null,S=-1,z=null,_=new G8,v=new G8,x=null,h=new P0(0),p=0,n=Z.width,m=Z.height,r=1,l=null,E0=null,D0=new G8(0,0,n,m),f0=new G8(0,0,n,m),d0=!1,a=new c7,X0=!1,c=!1,$0=new X8,d=new X8,K0=new w,W0=new G8,w0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},s=!1;function Z0(){return B===null?r:1}let I=Q;function R0(P,y){return Z.getContext(P,y)}try{let P={alpha:!0,depth:$,stencil:W,antialias:K,premultipliedAlpha:X,preserveDrawingBuffer:H,powerPreference:q,failIfMajorPerformanceCaveat:G};if("setAttribute"in Z)Z.setAttribute("data-engine","three.js r170");if(Z.addEventListener("webglcontextlost",t,!1),Z.addEventListener("webglcontextrestored",J0,!1),Z.addEventListener("webglcontextcreationerror",B0,!1),I===null){if(I=R0("webgl2",P),I===null)if(R0("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let U0,I0,Y0,g0,L0,A0,T,C,b,e,Q0,i,h0,O0,_0,m0,V0,C0,t0,u0,k0,c0,a0,R8;function j(){if(U0=new LK(I),U0.init(),c0=new ZH(I,U0),I0=new OK(I,U0,J,c0),Y0=new tX(I,U0),I0.reverseDepthBuffer&&V)Y0.buffers.depth.setReversed(!0);g0=new PK(I),L0=new pX,A0=new JH(I,U0,Y0,L0,I0,c0,g0),T=new MK(O),C=new _K(O),b=new j4(I),a0=new DK(I,b),e=new CK(I,b,g0,a0),Q0=new wK(I,e,b,g0),t0=new AK(I,I0,A0),m0=new RK(L0),i=new bX(O,T,C,U0,I0,a0,m0),h0=new KH(O,L0),O0=new uX,_0=new sX(U0),C0=new EK(O,T,C,Y0,Q0,U,X),V0=new aX(O,Q0,I0),R8=new XH(I,g0,I0,Y0),u0=new NK(I,U0,g0),k0=new kK(I,U0,g0),g0.programs=i.programs,O.capabilities=I0,O.extensions=U0,O.properties=L0,O.renderLists=O0,O.shadowMap=V0,O.state=Y0,O.info=g0}j();let q0=new u$(O,I);this.xr=q0,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=U0.get("WEBGL_lose_context");if(P)P.loseContext()},this.forceContextRestore=function(){let P=U0.get("WEBGL_lose_context");if(P)P.restoreContext()},this.getPixelRatio=function(){return r},this.setPixelRatio=function(P){if(P===void 0)return;r=P,this.setSize(n,m,!1)},this.getSize=function(P){return P.set(n,m)},this.setSize=function(P,y,g=!0){if(q0.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(n=P,m=y,Z.width=Math.floor(P*r),Z.height=Math.floor(y*r),g===!0)Z.style.width=P+"px",Z.style.height=y+"px";this.setViewport(0,0,P,y)},this.getDrawingBufferSize=function(P){return P.set(n*r,m*r).floor()},this.setDrawingBufferSize=function(P,y,g){n=P,m=y,r=g,Z.width=Math.floor(P*g),Z.height=Math.floor(y*g),this.setViewport(0,0,P,y)},this.getCurrentViewport=function(P){return P.copy(_)},this.getViewport=function(P){return P.copy(D0)},this.setViewport=function(P,y,g,u){if(P.isVector4)D0.set(P.x,P.y,P.z,P.w);else D0.set(P,y,g,u);Y0.viewport(_.copy(D0).multiplyScalar(r).round())},this.getScissor=function(P){return P.copy(f0)},this.setScissor=function(P,y,g,u){if(P.isVector4)f0.set(P.x,P.y,P.z,P.w);else f0.set(P,y,g,u);Y0.scissor(v.copy(f0).multiplyScalar(r).round())},this.getScissorTest=function(){return d0},this.setScissorTest=function(P){Y0.setScissorTest(d0=P)},this.setOpaqueSort=function(P){l=P},this.setTransparentSort=function(P){E0=P},this.getClearColor=function(P){return P.copy(C0.getClearColor())},this.setClearColor=function(){C0.setClearColor.apply(C0,arguments)},this.getClearAlpha=function(){return C0.getClearAlpha()},this.setClearAlpha=function(){C0.setClearAlpha.apply(C0,arguments)},this.clear=function(P=!0,y=!0,g=!0){let u=0;if(P){let f=!1;if(B!==null){let F0=B.texture.format;f=F0===1033||F0===1031||F0===1029}if(f){let F0=B.texture.type,z0=F0===1009||F0===1014||F0===1012||F0===1020||F0===1017||F0===1018,S0=C0.getClearColor(),v0=C0.getClearAlpha(),l0=S0.r,n0=S0.g,j0=S0.b;if(z0)F[0]=l0,F[1]=n0,F[2]=j0,F[3]=v0,I.clearBufferuiv(I.COLOR,0,F);else N[0]=l0,N[1]=n0,N[2]=j0,N[3]=v0,I.clearBufferiv(I.COLOR,0,N)}else u|=I.COLOR_BUFFER_BIT}if(y)u|=I.DEPTH_BUFFER_BIT;if(g)u|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);I.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Z.removeEventListener("webglcontextlost",t,!1),Z.removeEventListener("webglcontextrestored",J0,!1),Z.removeEventListener("webglcontextcreationerror",B0,!1),O0.dispose(),_0.dispose(),L0.dispose(),T.dispose(),C.dispose(),Q0.dispose(),a0.dispose(),R8.dispose(),i.dispose(),q0.dispose(),q0.removeEventListener("sessionstart",R5),q0.removeEventListener("sessionend",nZ),H6.stop()};function t(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function J0(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let P=g0.autoReset,y=V0.enabled,g=V0.autoUpdate,u=V0.needsUpdate,f=V0.type;j(),g0.autoReset=P,V0.enabled=y,V0.autoUpdate=g,V0.needsUpdate=u,V0.type=f}function B0(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function M0(P){let y=P.target;y.removeEventListener("dispose",M0),i0(y)}function i0(P){B8(P),L0.remove(P)}function B8(P){let y=L0.get(P).programs;if(y!==void 0){if(y.forEach(function(g){i.releaseProgram(g)}),P.isShaderMaterial)i.releaseShaderCache(P)}}this.renderBufferDirect=function(P,y,g,u,f,F0){if(y===null)y=w0;let z0=f.isMesh&&f.matrixWorld.determinant()<0,S0=sW(P,y,g,u,f);Y0.setMaterial(u,z0);let v0=g.index,l0=1;if(u.wireframe===!0){if(v0=e.getWireframeAttribute(g),v0===void 0)return;l0=2}let n0=g.drawRange,j0=g.attributes.position,Z8=n0.start*l0,F8=(n0.start+n0.count)*l0;if(F0!==null)Z8=Math.max(Z8,F0.start*l0),F8=Math.min(F8,(F0.start+F0.count)*l0);if(v0!==null)Z8=Math.max(Z8,0),F8=Math.min(F8,v0.count);else if(j0!==void 0&&j0!==null)Z8=Math.max(Z8,0),F8=Math.min(F8,j0.count);let E8=F8-Z8;if(E8<0||E8===1/0)return;a0.setup(f,u,S0,g,v0);let n8,Y8=u0;if(v0!==null)n8=b.get(v0),Y8=k0,Y8.setIndex(n8);if(f.isMesh)if(u.wireframe===!0)Y0.setLineWidth(u.wireframeLinewidth*Z0()),Y8.setMode(I.LINES);else Y8.setMode(I.TRIANGLES);else if(f.isLine){let y0=u.linewidth;if(y0===void 0)y0=1;if(Y0.setLineWidth(y0*Z0()),f.isLineSegments)Y8.setMode(I.LINES);else if(f.isLineLoop)Y8.setMode(I.LINE_LOOP);else Y8.setMode(I.LINE_STRIP)}else if(f.isPoints)Y8.setMode(I.POINTS);else if(f.isSprite)Y8.setMode(I.TRIANGLES);if(f.isBatchedMesh)if(f._multiDrawInstances!==null)Y8.renderMultiDrawInstances(f._multiDrawStarts,f._multiDrawCounts,f._multiDrawCount,f._multiDrawInstances);else if(!U0.get("WEBGL_multi_draw")){let{_multiDrawStarts:y0,_multiDrawCounts:w5,_multiDrawCount:K8}=f,H5=v0?b.get(v0).bytesPerElement:1,w6=L0.get(u).currentProgram.getUniforms();for(let i8=0;i8<K8;i8++)w6.setValue(I,"_gl_DrawID",i8),Y8.render(y0[i8]/H5,w5[i8])}else Y8.renderMultiDraw(f._multiDrawStarts,f._multiDrawCounts,f._multiDrawCount);else if(f.isInstancedMesh)Y8.renderInstances(Z8,E8,f.count);else if(g.isInstancedBufferGeometry){let y0=g._maxInstanceCount!==void 0?g._maxInstanceCount:1/0,w5=Math.min(g.instanceCount,y0);Y8.renderInstances(Z8,E8,w5)}else Y8.render(Z8,E8)};function f8(P,y,g){if(P.transparent===!0&&P.side===2&&P.forceSinglePass===!1)P.side=1,P.needsUpdate=!0,Q7(P,y,g),P.side=0,P.needsUpdate=!0,Q7(P,y,g),P.side=2;else Q7(P,y,g)}this.compile=function(P,y,g=null){if(g===null)g=P;if(D=_0.get(g),D.init(y),M.push(D),g.traverseVisible(function(f){if(f.isLight&&f.layers.test(y.layers)){if(D.pushLight(f),f.castShadow)D.pushShadow(f)}}),P!==g)P.traverseVisible(function(f){if(f.isLight&&f.layers.test(y.layers)){if(D.pushLight(f),f.castShadow)D.pushShadow(f)}});D.setupLights();let u=new Set;return P.traverse(function(f){if(!(f.isMesh||f.isPoints||f.isLine||f.isSprite))return;let F0=f.material;if(F0)if(Array.isArray(F0))for(let z0=0;z0<F0.length;z0++){let S0=F0[z0];f8(S0,g,f),u.add(S0)}else f8(F0,g,f),u.add(F0)}),M.pop(),D=null,u},this.compileAsync=function(P,y,g=null){let u=this.compile(P,y,g);return new Promise((f)=>{function F0(){if(u.forEach(function(z0){if(L0.get(z0).currentProgram.isReady())u.delete(z0)}),u.size===0){f(P);return}setTimeout(F0,10)}if(U0.get("KHR_parallel_shader_compile")!==null)F0();else setTimeout(F0,10)})};let W8=null;function A5(P){if(W8)W8(P)}function R5(){H6.stop()}function nZ(){H6.start()}let H6=new A$;if(H6.setAnimationLoop(A5),typeof self<"u")H6.setContext(self);this.setAnimationLoop=function(P){W8=P,q0.setAnimationLoop(P),P===null?H6.stop():H6.start()},q0.addEventListener("sessionstart",R5),q0.addEventListener("sessionend",nZ),this.render=function(P,y){if(y!==void 0&&y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(y.parent===null&&y.matrixWorldAutoUpdate===!0)y.updateMatrixWorld();if(q0.enabled===!0&&q0.isPresenting===!0){if(q0.cameraAutoUpdate===!0)q0.updateCamera(y);y=q0.getCamera()}if(P.isScene===!0)P.onBeforeRender(O,P,y,B);if(D=_0.get(P,M.length),D.init(y),M.push(D),d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),a.setFromProjectionMatrix(d),c=this.localClippingEnabled,X0=m0.init(this.clippingPlanes,c),R=O0.get(P,E.length),R.init(),E.push(R),q0.enabled===!0&&q0.isPresenting===!0){let F0=O.xr.getDepthSensingMesh();if(F0!==null)FJ(F0,y,-1/0,O.sortObjects)}if(FJ(P,y,0,O.sortObjects),R.finish(),O.sortObjects===!0)R.sort(l,E0);if(s=q0.enabled===!1||q0.isPresenting===!1||q0.hasDepthSensing()===!1,s)C0.addToRenderList(R,P);if(this.info.render.frame++,X0===!0)m0.beginShadows();let g=D.state.shadowsArray;if(V0.render(g,P,y),X0===!0)m0.endShadows();if(this.info.autoReset===!0)this.info.reset();let{opaque:u,transmissive:f}=R;if(D.setupLights(),y.isArrayCamera){let F0=y.cameras;if(f.length>0)for(let z0=0,S0=F0.length;z0<S0;z0++){let v0=F0[z0];iZ(u,f,P,v0)}if(s)C0.render(P);for(let z0=0,S0=F0.length;z0<S0;z0++){let v0=F0[z0];sZ(R,P,v0,v0.viewport)}}else{if(f.length>0)iZ(u,f,P,y);if(s)C0.render(P);sZ(R,P,y)}if(B!==null)A0.updateMultisampleRenderTarget(B),A0.updateRenderTargetMipmap(B);if(P.isScene===!0)P.onAfterRender(O,P,y);if(a0.resetDefaultState(),S=-1,z=null,M.pop(),M.length>0){if(D=M[M.length-1],X0===!0)m0.setGlobalState(O.clippingPlanes,D.state.camera)}else D=null;if(E.pop(),E.length>0)R=E[E.length-1];else R=null};function FJ(P,y,g,u){if(P.visible===!1)return;if(P.layers.test(y.layers)){if(P.isGroup)g=P.renderOrder;else if(P.isLOD){if(P.autoUpdate===!0)P.update(y)}else if(P.isLight){if(D.pushLight(P),P.castShadow)D.pushShadow(P)}else if(P.isSprite){if(!P.frustumCulled||a.intersectsSprite(P)){if(u)W0.setFromMatrixPosition(P.matrixWorld).applyMatrix4(d);let z0=Q0.update(P),S0=P.material;if(S0.visible)R.push(P,z0,S0,g,W0.z,null)}}else if(P.isMesh||P.isLine||P.isPoints){if(!P.frustumCulled||a.intersectsObject(P)){let z0=Q0.update(P),S0=P.material;if(u){if(P.boundingSphere!==void 0){if(P.boundingSphere===null)P.computeBoundingSphere();W0.copy(P.boundingSphere.center)}else{if(z0.boundingSphere===null)z0.computeBoundingSphere();W0.copy(z0.boundingSphere.center)}W0.applyMatrix4(P.matrixWorld).applyMatrix4(d)}if(Array.isArray(S0)){let v0=z0.groups;for(let l0=0,n0=v0.length;l0<n0;l0++){let j0=v0[l0],Z8=S0[j0.materialIndex];if(Z8&&Z8.visible)R.push(P,z0,Z8,g,W0.z,j0)}}else if(S0.visible)R.push(P,z0,S0,g,W0.z,null)}}}let F0=P.children;for(let z0=0,S0=F0.length;z0<S0;z0++)FJ(F0[z0],y,g,u)}function sZ(P,y,g,u){let{opaque:f,transmissive:F0,transparent:z0}=P;if(D.setupLightsView(g),X0===!0)m0.setGlobalState(O.clippingPlanes,g);if(u)Y0.viewport(_.copy(u));if(f.length>0)Z7(f,y,g);if(F0.length>0)Z7(F0,y,g);if(z0.length>0)Z7(z0,y,g);Y0.buffers.depth.setTest(!0),Y0.buffers.depth.setMask(!0),Y0.buffers.color.setMask(!0),Y0.setPolygonOffset(!1)}function iZ(P,y,g,u){if((g.isScene===!0?g.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[u.id]===void 0)D.state.transmissionRenderTarget[u.id]=new b8(1,1,{generateMipmaps:!0,type:U0.has("EXT_color_buffer_half_float")||U0.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:J8.workingColorSpace});let F0=D.state.transmissionRenderTarget[u.id],z0=u.viewport||_;F0.setSize(z0.z,z0.w);let S0=O.getRenderTarget();if(O.setRenderTarget(F0),O.getClearColor(h),p=O.getClearAlpha(),p<1)O.setClearColor(16777215,0.5);if(O.clear(),s)C0.render(g);let v0=O.toneMapping;O.toneMapping=0;let l0=u.viewport;if(u.viewport!==void 0)u.viewport=void 0;if(D.setupLightsView(u),X0===!0)m0.setGlobalState(O.clippingPlanes,u);if(Z7(P,g,u),A0.updateMultisampleRenderTarget(F0),A0.updateRenderTargetMipmap(F0),U0.has("WEBGL_multisampled_render_to_texture")===!1){let n0=!1;for(let j0=0,Z8=y.length;j0<Z8;j0++){let F8=y[j0],E8=F8.object,n8=F8.geometry,Y8=F8.material,y0=F8.group;if(Y8.side===2&&E8.layers.test(u.layers)){let w5=Y8.side;Y8.side=1,Y8.needsUpdate=!0,oZ(E8,g,u,n8,Y8,y0),Y8.side=w5,Y8.needsUpdate=!0,n0=!0}}if(n0===!0)A0.updateMultisampleRenderTarget(F0),A0.updateRenderTargetMipmap(F0)}if(O.setRenderTarget(S0),O.setClearColor(h,p),l0!==void 0)u.viewport=l0;O.toneMapping=v0}function Z7(P,y,g){let u=y.isScene===!0?y.overrideMaterial:null;for(let f=0,F0=P.length;f<F0;f++){let z0=P[f],S0=z0.object,v0=z0.geometry,l0=u===null?z0.material:u,n0=z0.group;if(S0.layers.test(g.layers))oZ(S0,y,g,v0,l0,n0)}}function oZ(P,y,g,u,f,F0){if(P.onBeforeRender(O,y,g,u,f,F0),P.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),f.onBeforeRender(O,y,g,u,P,F0),f.transparent===!0&&f.side===2&&f.forceSinglePass===!1)f.side=1,f.needsUpdate=!0,O.renderBufferDirect(g,y,u,f,P,F0),f.side=0,f.needsUpdate=!0,O.renderBufferDirect(g,y,u,f,P,F0),f.side=2;else O.renderBufferDirect(g,y,u,f,P,F0);P.onAfterRender(O,y,g,u,f,F0)}function Q7(P,y,g){if(y.isScene!==!0)y=w0;let u=L0.get(P),f=D.state.lights,F0=D.state.shadowsArray,z0=f.state.version,S0=i.getParameters(P,f.state,F0,y,g),v0=i.getProgramCacheKey(S0),l0=u.programs;if(u.environment=P.isMeshStandardMaterial?y.environment:null,u.fog=y.fog,u.envMap=(P.isMeshStandardMaterial?C:T).get(P.envMap||u.environment),u.envMapRotation=u.environment!==null&&P.envMap===null?y.environmentRotation:P.envMapRotation,l0===void 0)P.addEventListener("dispose",M0),l0=new Map,u.programs=l0;let n0=l0.get(v0);if(n0!==void 0){if(u.currentProgram===n0&&u.lightsStateVersion===z0)return rZ(P,S0),n0}else S0.uniforms=i.getUniforms(P),P.onBeforeCompile(S0,O),n0=i.acquireProgram(S0,v0),l0.set(v0,n0),u.uniforms=S0.uniforms;let j0=u.uniforms;if(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)j0.clippingPlanes=m0.uniform;if(rZ(P,S0),u.needsLights=oW(P),u.lightsStateVersion=z0,u.needsLights)j0.ambientLightColor.value=f.state.ambient,j0.lightProbe.value=f.state.probe,j0.directionalLights.value=f.state.directional,j0.directionalLightShadows.value=f.state.directionalShadow,j0.spotLights.value=f.state.spot,j0.spotLightShadows.value=f.state.spotShadow,j0.rectAreaLights.value=f.state.rectArea,j0.ltc_1.value=f.state.rectAreaLTC1,j0.ltc_2.value=f.state.rectAreaLTC2,j0.pointLights.value=f.state.point,j0.pointLightShadows.value=f.state.pointShadow,j0.hemisphereLights.value=f.state.hemi,j0.directionalShadowMap.value=f.state.directionalShadowMap,j0.directionalShadowMatrix.value=f.state.directionalShadowMatrix,j0.spotShadowMap.value=f.state.spotShadowMap,j0.spotLightMatrix.value=f.state.spotLightMatrix,j0.spotLightMap.value=f.state.spotLightMap,j0.pointShadowMap.value=f.state.pointShadowMap,j0.pointShadowMatrix.value=f.state.pointShadowMatrix;return u.currentProgram=n0,u.uniformsList=null,n0}function aZ(P){if(P.uniformsList===null){let y=P.currentProgram.getUniforms();P.uniformsList=w9.seqWithValue(y.seq,P.uniforms)}return P.uniformsList}function rZ(P,y){let g=L0.get(P);g.outputColorSpace=y.outputColorSpace,g.batching=y.batching,g.batchingColor=y.batchingColor,g.instancing=y.instancing,g.instancingColor=y.instancingColor,g.instancingMorph=y.instancingMorph,g.skinning=y.skinning,g.morphTargets=y.morphTargets,g.morphNormals=y.morphNormals,g.morphColors=y.morphColors,g.morphTargetsCount=y.morphTargetsCount,g.numClippingPlanes=y.numClippingPlanes,g.numIntersection=y.numClipIntersection,g.vertexAlphas=y.vertexAlphas,g.vertexTangents=y.vertexTangents,g.toneMapping=y.toneMapping}function sW(P,y,g,u,f){if(y.isScene!==!0)y=w0;A0.resetTextureUnits();let F0=y.fog,z0=u.isMeshStandardMaterial?y.environment:null,S0=B===null?O.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:"srgb-linear",v0=(u.isMeshStandardMaterial?C:T).get(u.envMap||z0),l0=u.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,n0=!!g.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),j0=!!g.morphAttributes.position,Z8=!!g.morphAttributes.normal,F8=!!g.morphAttributes.color,E8=0;if(u.toneMapped){if(B===null||B.isXRRenderTarget===!0)E8=O.toneMapping}let n8=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,Y8=n8!==void 0?n8.length:0,y0=L0.get(u),w5=D.state.lights;if(X0===!0){if(c===!0||P!==z){let Z5=P===z&&u.id===S;m0.setState(u,P,Z5)}}let K8=!1;if(u.version===y0.__version){if(y0.needsLights&&y0.lightsStateVersion!==w5.state.version)K8=!0;else if(y0.outputColorSpace!==S0)K8=!0;else if(f.isBatchedMesh&&y0.batching===!1)K8=!0;else if(!f.isBatchedMesh&&y0.batching===!0)K8=!0;else if(f.isBatchedMesh&&y0.batchingColor===!0&&f.colorTexture===null)K8=!0;else if(f.isBatchedMesh&&y0.batchingColor===!1&&f.colorTexture!==null)K8=!0;else if(f.isInstancedMesh&&y0.instancing===!1)K8=!0;else if(!f.isInstancedMesh&&y0.instancing===!0)K8=!0;else if(f.isSkinnedMesh&&y0.skinning===!1)K8=!0;else if(!f.isSkinnedMesh&&y0.skinning===!0)K8=!0;else if(f.isInstancedMesh&&y0.instancingColor===!0&&f.instanceColor===null)K8=!0;else if(f.isInstancedMesh&&y0.instancingColor===!1&&f.instanceColor!==null)K8=!0;else if(f.isInstancedMesh&&y0.instancingMorph===!0&&f.morphTexture===null)K8=!0;else if(f.isInstancedMesh&&y0.instancingMorph===!1&&f.morphTexture!==null)K8=!0;else if(y0.envMap!==v0)K8=!0;else if(u.fog===!0&&y0.fog!==F0)K8=!0;else if(y0.numClippingPlanes!==void 0&&(y0.numClippingPlanes!==m0.numPlanes||y0.numIntersection!==m0.numIntersection))K8=!0;else if(y0.vertexAlphas!==l0)K8=!0;else if(y0.vertexTangents!==n0)K8=!0;else if(y0.morphTargets!==j0)K8=!0;else if(y0.morphNormals!==Z8)K8=!0;else if(y0.morphColors!==F8)K8=!0;else if(y0.toneMapping!==E8)K8=!0;else if(y0.morphTargetsCount!==Y8)K8=!0}else K8=!0,y0.__version=u.version;let H5=y0.currentProgram;if(K8===!0)H5=Q7(u,y,f);let w6=!1,i8=!1,U9=!1,D8=H5.getUniforms(),M5=y0.uniforms;if(Y0.useProgram(H5.program))w6=!0,i8=!0,U9=!0;if(u.id!==S)S=u.id,i8=!0;if(w6||z!==P){if(Y0.buffers.depth.getReversed())$0.copy(P.projectionMatrix),E4($0),D4($0),D8.setValue(I,"projectionMatrix",$0);else D8.setValue(I,"projectionMatrix",P.projectionMatrix);D8.setValue(I,"viewMatrix",P.matrixWorldInverse);let d5=D8.map.cameraPosition;if(d5!==void 0)d5.setValue(I,K0.setFromMatrixPosition(P.matrixWorld));if(I0.logarithmicDepthBuffer)D8.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)D8.setValue(I,"isOrthographic",P.isOrthographicCamera===!0);if(z!==P)z=P,i8=!0,U9=!0}if(f.isSkinnedMesh){D8.setOptional(I,f,"bindMatrix"),D8.setOptional(I,f,"bindMatrixInverse");let Z5=f.skeleton;if(Z5){if(Z5.boneTexture===null)Z5.computeBoneTexture();D8.setValue(I,"boneTexture",Z5.boneTexture,A0)}}if(f.isBatchedMesh){if(D8.setOptional(I,f,"batchingTexture"),D8.setValue(I,"batchingTexture",f._matricesTexture,A0),D8.setOptional(I,f,"batchingIdTexture"),D8.setValue(I,"batchingIdTexture",f._indirectTexture,A0),D8.setOptional(I,f,"batchingColorTexture"),f._colorsTexture!==null)D8.setValue(I,"batchingColorTexture",f._colorsTexture,A0)}let V9=g.morphAttributes;if(V9.position!==void 0||V9.normal!==void 0||V9.color!==void 0)t0.update(f,g,H5);if(i8||y0.receiveShadow!==f.receiveShadow)y0.receiveShadow=f.receiveShadow,D8.setValue(I,"receiveShadow",f.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)M5.envMap.value=v0,M5.flipEnvMap.value=v0.isCubeTexture&&v0.isRenderTargetTexture===!1?-1:1;if(u.isMeshStandardMaterial&&u.envMap===null&&y.environment!==null)M5.envMapIntensity.value=y.environmentIntensity;if(i8){if(D8.setValue(I,"toneMappingExposure",O.toneMappingExposure),y0.needsLights)iW(M5,U9);if(F0&&u.fog===!0)h0.refreshFogUniforms(M5,F0);h0.refreshMaterialUniforms(M5,u,r,m,D.state.transmissionRenderTarget[P.id]),w9.upload(I,aZ(y0),M5,A0)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)w9.upload(I,aZ(y0),M5,A0),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)D8.setValue(I,"center",f.center);if(D8.setValue(I,"modelViewMatrix",f.modelViewMatrix),D8.setValue(I,"normalMatrix",f.normalMatrix),D8.setValue(I,"modelMatrix",f.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let Z5=u.uniformsGroups;for(let d5=0,c5=Z5.length;d5<c5;d5++){let tZ=Z5[d5];R8.update(tZ,H5),R8.bind(tZ,H5)}}return H5}function iW(P,y){P.ambientLightColor.needsUpdate=y,P.lightProbe.needsUpdate=y,P.directionalLights.needsUpdate=y,P.directionalLightShadows.needsUpdate=y,P.pointLights.needsUpdate=y,P.pointLightShadows.needsUpdate=y,P.spotLights.needsUpdate=y,P.spotLightShadows.needsUpdate=y,P.rectAreaLights.needsUpdate=y,P.hemisphereLights.needsUpdate=y}function oW(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}if(this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,y,g){L0.get(P.texture).__webglTexture=y,L0.get(P.depthTexture).__webglTexture=g;let u=L0.get(P);if(u.__hasExternalTextures=!0,u.__autoAllocateDepthBuffer=g===void 0,!u.__autoAllocateDepthBuffer){if(U0.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}},this.setRenderTargetFramebuffer=function(P,y){let g=L0.get(P);g.__webglFramebuffer=y,g.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(P,y=0,g=0){B=P,A=y,k=g;let u=!0,f=null,F0=!1,z0=!1;if(P){let v0=L0.get(P);if(v0.__useDefaultFramebuffer!==void 0)Y0.bindFramebuffer(I.FRAMEBUFFER,null),u=!1;else if(v0.__webglFramebuffer===void 0)A0.setupRenderTarget(P);else if(v0.__hasExternalTextures)A0.rebindTextures(P,L0.get(P.texture).__webglTexture,L0.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let j0=P.depthTexture;if(v0.__boundDepthTexture!==j0){if(j0!==null&&L0.has(j0)&&(P.width!==j0.image.width||P.height!==j0.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A0.setupDepthRenderbuffer(P)}}let l0=P.texture;if(l0.isData3DTexture||l0.isDataArrayTexture||l0.isCompressedArrayTexture)z0=!0;let n0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget){if(Array.isArray(n0[y]))f=n0[y][g];else f=n0[y];F0=!0}else if(P.samples>0&&A0.useMultisampledRTT(P)===!1)f=L0.get(P).__webglMultisampledFramebuffer;else if(Array.isArray(n0))f=n0[g];else f=n0;_.copy(P.viewport),v.copy(P.scissor),x=P.scissorTest}else _.copy(D0).multiplyScalar(r).floor(),v.copy(f0).multiplyScalar(r).floor(),x=d0;if(Y0.bindFramebuffer(I.FRAMEBUFFER,f)&&u)Y0.drawBuffers(P,f);if(Y0.viewport(_),Y0.scissor(v),Y0.setScissorTest(x),F0){let v0=L0.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+y,v0.__webglTexture,g)}else if(z0){let v0=L0.get(P.texture),l0=y||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,v0.__webglTexture,g||0,l0)}S=-1},this.readRenderTargetPixels=function(P,y,g,u,f,F0,z0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let S0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)S0=S0[z0];if(S0){Y0.bindFramebuffer(I.FRAMEBUFFER,S0);try{let v0=P.texture,l0=v0.format,n0=v0.type;if(!I0.textureFormatReadable(l0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I0.textureTypeReadable(n0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(y>=0&&y<=P.width-u&&(g>=0&&g<=P.height-f))I.readPixels(y,g,u,f,c0.convert(l0),c0.convert(n0),F0)}finally{let v0=B!==null?L0.get(B).__webglFramebuffer:null;Y0.bindFramebuffer(I.FRAMEBUFFER,v0)}}},this.readRenderTargetPixelsAsync=async function(P,y,g,u,f,F0,z0){if(!(P&&P.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let S0=L0.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&z0!==void 0)S0=S0[z0];if(S0){let v0=P.texture,l0=v0.format,n0=v0.type;if(!I0.textureFormatReadable(l0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I0.textureTypeReadable(n0))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(y>=0&&y<=P.width-u&&(g>=0&&g<=P.height-f)){Y0.bindFramebuffer(I.FRAMEBUFFER,S0);let j0=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,j0),I.bufferData(I.PIXEL_PACK_BUFFER,F0.byteLength,I.STREAM_READ),I.readPixels(y,g,u,f,c0.convert(l0),c0.convert(n0),0);let Z8=B!==null?L0.get(B).__webglFramebuffer:null;Y0.bindFramebuffer(I.FRAMEBUFFER,Z8);let F8=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await F4(I,F8,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,j0),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,F0),I.deleteBuffer(j0),I.deleteSync(F8),F0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,y=null,g=0){if(P.isTexture!==!0)C9("WebGLRenderer: copyFramebufferToTexture function signature has changed."),y=arguments[0]||null,P=arguments[1];let u=Math.pow(2,-g),f=Math.floor(P.image.width*u),F0=Math.floor(P.image.height*u),z0=y!==null?y.x:0,S0=y!==null?y.y:0;A0.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,g,0,0,z0,S0,f,F0),Y0.unbindTexture()},this.copyTextureToTexture=function(P,y,g=null,u=null,f=0){if(P.isTexture!==!0)C9("WebGLRenderer: copyTextureToTexture function signature has changed."),u=arguments[0]||null,P=arguments[1],y=arguments[2],f=arguments[3]||0,g=null;let F0,z0,S0,v0,l0,n0,j0,Z8,F8,E8=P.isCompressedTexture?P.mipmaps[f]:P.image;if(g!==null)F0=g.max.x-g.min.x,z0=g.max.y-g.min.y,S0=g.isBox3?g.max.z-g.min.z:1,v0=g.min.x,l0=g.min.y,n0=g.isBox3?g.min.z:0;else F0=E8.width,z0=E8.height,S0=E8.depth||1,v0=0,l0=0,n0=0;if(u!==null)j0=u.x,Z8=u.y,F8=u.z;else j0=0,Z8=0,F8=0;let n8=c0.convert(y.format),Y8=c0.convert(y.type),y0;if(y.isData3DTexture)A0.setTexture3D(y,0),y0=I.TEXTURE_3D;else if(y.isDataArrayTexture||y.isCompressedArrayTexture)A0.setTexture2DArray(y,0),y0=I.TEXTURE_2D_ARRAY;else A0.setTexture2D(y,0),y0=I.TEXTURE_2D;I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,y.unpackAlignment);let w5=I.getParameter(I.UNPACK_ROW_LENGTH),K8=I.getParameter(I.UNPACK_IMAGE_HEIGHT),H5=I.getParameter(I.UNPACK_SKIP_PIXELS),w6=I.getParameter(I.UNPACK_SKIP_ROWS),i8=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,E8.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,E8.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,v0),I.pixelStorei(I.UNPACK_SKIP_ROWS,l0),I.pixelStorei(I.UNPACK_SKIP_IMAGES,n0);let U9=P.isDataArrayTexture||P.isData3DTexture,D8=y.isDataArrayTexture||y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let M5=L0.get(P),V9=L0.get(y),Z5=L0.get(M5.__renderTarget),d5=L0.get(V9.__renderTarget);Y0.bindFramebuffer(I.READ_FRAMEBUFFER,Z5.__webglFramebuffer),Y0.bindFramebuffer(I.DRAW_FRAMEBUFFER,d5.__webglFramebuffer);for(let c5=0;c5<S0;c5++){if(U9)I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L0.get(P).__webglTexture,f,n0+c5);if(P.isDepthTexture){if(D8)I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,L0.get(y).__webglTexture,f,F8+c5);I.blitFramebuffer(v0,l0,F0,z0,j0,Z8,F0,z0,I.DEPTH_BUFFER_BIT,I.NEAREST)}else if(D8)I.copyTexSubImage3D(y0,f,j0,Z8,F8+c5,v0,l0,F0,z0);else I.copyTexSubImage2D(y0,f,j0,Z8,F8+c5,v0,l0,F0,z0)}Y0.bindFramebuffer(I.READ_FRAMEBUFFER,null),Y0.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(D8)if(P.isDataTexture||P.isData3DTexture)I.texSubImage3D(y0,f,j0,Z8,F8,F0,z0,S0,n8,Y8,E8.data);else if(y.isCompressedArrayTexture)I.compressedTexSubImage3D(y0,f,j0,Z8,F8,F0,z0,S0,n8,E8.data);else I.texSubImage3D(y0,f,j0,Z8,F8,F0,z0,S0,n8,Y8,E8);else if(P.isDataTexture)I.texSubImage2D(I.TEXTURE_2D,f,j0,Z8,F0,z0,n8,Y8,E8.data);else if(P.isCompressedTexture)I.compressedTexSubImage2D(I.TEXTURE_2D,f,j0,Z8,E8.width,E8.height,n8,E8.data);else I.texSubImage2D(I.TEXTURE_2D,f,j0,Z8,F0,z0,n8,Y8,E8);if(I.pixelStorei(I.UNPACK_ROW_LENGTH,w5),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,K8),I.pixelStorei(I.UNPACK_SKIP_PIXELS,H5),I.pixelStorei(I.UNPACK_SKIP_ROWS,w6),I.pixelStorei(I.UNPACK_SKIP_IMAGES,i8),f===0&&y.generateMipmaps)I.generateMipmap(y0);Y0.unbindTexture()},this.copyTextureToTexture3D=function(P,y,g=null,u=null,f=0){if(P.isTexture!==!0)C9("WebGLRenderer: copyTextureToTexture3D function signature has changed."),g=arguments[0]||null,u=arguments[1]||null,P=arguments[2],y=arguments[3],f=arguments[4]||0;return C9('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,y,g,u,f)},this.initRenderTarget=function(P){if(L0.get(P).__webglFramebuffer===void 0)A0.setupRenderTarget(P)},this.initTexture=function(P){if(P.isCubeTexture)A0.setTextureCube(P,0);else if(P.isData3DTexture)A0.setTexture3D(P,0);else if(P.isDataArrayTexture||P.isCompressedArrayTexture)A0.setTexture2DArray(P,0);else A0.setTexture2D(P,0);Y0.unbindTexture()},this.resetState=function(){A=0,k=0,B=null,Y0.reset(),a0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Z=this.getContext();Z.drawingBufferColorspace=J8._getDrawingBufferColorSpace(J),Z.unpackColorSpace=J8._getUnpackColorSpace()}}class s7{constructor(J,Z=0.00025){this.isFogExp2=!0,this.name="",this.color=new P0(J),this.density=Z}clone(){return new s7(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class p9 extends N8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _5,this.environmentIntensity=1,this.environmentRotation=new _5,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Z){if(super.copy(J,Z),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Z=super.toJSON(J);if(this.fog!==null)Z.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Z.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Z.object.backgroundIntensity=this.backgroundIntensity;if(Z.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Z.object.environmentIntensity=this.environmentIntensity;return Z.object.environmentRotation=this.environmentRotation.toArray(),Z}}class GZ{constructor(J,Z){this.isInterleavedBuffer=!0,this.array=J,this.stride=Z,this.count=J!==void 0?J.length/Z:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=B5()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Z){this.updateRanges.push({start:J,count:Z})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Z,Q){J*=this.stride,Q*=Z.stride;for(let $=0,W=this.stride;$<W;$++)this.array[J+$]=Z.array[Q+$];return this}set(J,Z=0){return this.array.set(J,Z),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=B5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Q=new this.constructor(Z,this.stride);return Q.setUsage(this.usage),Q}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=B5();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var m8=new w;class f9{constructor(J,Z,Q,$=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Z,this.offset=Q,this.normalized=$}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Z=0,Q=this.data.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyMatrix4(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}applyNormalMatrix(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.applyNormalMatrix(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}transformDirection(J){for(let Z=0,Q=this.count;Z<Q;Z++)m8.fromBufferAttribute(this,Z),m8.transformDirection(J),this.setXYZ(Z,m8.x,m8.y,m8.z);return this}getComponent(J,Z){let Q=this.array[J*this.data.stride+this.offset+Z];if(this.normalized)Q=V5(Q,this.array);return Q}setComponent(J,Z,Q){if(this.normalized)Q=H8(Q,this.array);return this.data.array[J*this.data.stride+this.offset+Z]=Q,this}setX(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.data.array[J*this.data.stride+this.offset]=Z,this}setY(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+1]=Z,this}setZ(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+2]=Z,this}setW(J,Z){if(this.normalized)Z=H8(Z,this.array);return this.data.array[J*this.data.stride+this.offset+3]=Z,this}getX(J){let Z=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Z=V5(Z,this.array);return Z}getY(J){let Z=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Z=V5(Z,this.array);return Z}getZ(J){let Z=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Z=V5(Z,this.array);return Z}getW(J){let Z=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Z=V5(Z,this.array);return Z}setXY(J,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this}setXYZ(J,Z,Q,$){if(J=J*this.data.stride+this.offset,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array),$=H8($,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this}setXYZW(J,Z,Q,$,W){if(J=J*this.data.stride+this.offset,this.normalized)Z=H8(Z,this.array),Q=H8(Q,this.array),$=H8($,this.array),W=H8(W,this.array);return this.data.array[J+0]=Z,this.data.array[J+1]=Q,this.data.array[J+2]=$,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return new O8(new this.array.constructor(Z),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new f9(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Z=[];for(let Q=0;Q<this.count;Q++){let $=Q*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Z.push(this.data.array[$+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Z,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class z6 extends x5{static get type(){return"SpriteMaterial"}constructor(J){super();this.isSpriteMaterial=!0,this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var m6,O9=new w,l6=new w,d6=new w,c6=new o,R9=new o,m$=new X8,L7=new w,M9=new w,C7=new w,dQ=new o,gJ=new o,cQ=new o;class t6 extends N8{constructor(J=new z6){super();if(this.isSprite=!0,this.type="Sprite",m6===void 0){m6=new U8;let Z=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Q=new GZ(Z,5);m6.setIndex([0,1,2,0,2,3]),m6.setAttribute("position",new f9(Q,3,0,!1)),m6.setAttribute("uv",new f9(Q,2,3,!1))}this.geometry=m6,this.material=J,this.center=new o(0.5,0.5)}raycast(J,Z){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(l6.setFromMatrixScale(this.matrixWorld),m$.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),d6.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)l6.multiplyScalar(-d6.z);let Q=this.material.rotation,$,W;if(Q!==0)W=Math.cos(Q),$=Math.sin(Q);let Y=this.center;k7(L7.set(-0.5,-0.5,0),d6,Y,l6,$,W),k7(M9.set(0.5,-0.5,0),d6,Y,l6,$,W),k7(C7.set(0.5,0.5,0),d6,Y,l6,$,W),dQ.set(0,0),gJ.set(1,0),cQ.set(1,1);let K=J.ray.intersectTriangle(L7,M9,C7,!1,O9);if(K===null){if(k7(M9.set(-0.5,0.5,0),d6,Y,l6,$,W),gJ.set(0,1),K=J.ray.intersectTriangle(L7,C7,M9,!1,O9),K===null)return}let X=J.ray.origin.distanceTo(O9);if(X<J.near||X>J.far)return;Z.push({distance:X,point:O9.clone(),uv:$5.getInterpolation(O9,L7,M9,C7,dQ,gJ,cQ,new o),face:null,object:this})}copy(J,Z){if(super.copy(J,Z),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function k7(J,Z,Q,$,W,Y){if(c6.subVectors(J,Q).addScalar(0.5).multiply($),W!==void 0)R9.x=Y*c6.x-W*c6.y,R9.y=W*c6.x+Y*c6.y;else R9.copy(c6);J.copy(Z),J.x+=R9.x,J.y+=R9.y,J.applyMatrix4(m$)}class l$ extends h8{constructor(J=null,Z=1,Q=1,$,W,Y,K,X,H=1003,q=1003,G,V){super(null,Y,K,X,H,q,$,W,G,V);this.isDataTexture=!0,this.image={data:J,width:Z,height:Q},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class h7 extends O8{constructor(J,Z,Q,$=1){super(J,Z,Q);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=$}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var n6=new X8,nQ=new X8,P7=[],sQ=new J6,HH=new X8,z9=new H0,B9=new Z6;class e6 extends H0{constructor(J,Z,Q){super(J,Z);this.isInstancedMesh=!0,this.instanceMatrix=new h7(new Float32Array(Q*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Q,this.boundingBox=null,this.boundingSphere=null;for(let $=0;$<Q;$++)this.setMatrixAt($,HH)}computeBoundingBox(){let J=this.geometry,Z=this.count;if(this.boundingBox===null)this.boundingBox=new J6;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,n6),sQ.copy(J.boundingBox).applyMatrix4(n6),this.boundingBox.union(sQ)}computeBoundingSphere(){let J=this.geometry,Z=this.count;if(this.boundingSphere===null)this.boundingSphere=new Z6;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Q=0;Q<Z;Q++)this.getMatrixAt(Q,n6),B9.copy(J.boundingSphere).applyMatrix4(n6),this.boundingSphere.union(B9)}copy(J,Z){if(super.copy(J,Z),this.instanceMatrix.copy(J.instanceMatrix),J.morphTexture!==null)this.morphTexture=J.morphTexture.clone();if(J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,Z){Z.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,Z){Z.fromArray(this.instanceMatrix.array,J*16)}getMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=this.morphTexture.source.data.data,W=Q.length+1,Y=J*W+1;for(let K=0;K<Q.length;K++)Q[K]=$[Y+K]}raycast(J,Z){let Q=this.matrixWorld,$=this.count;if(z9.geometry=this.geometry,z9.material=this.material,z9.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(B9.copy(this.boundingSphere),B9.applyMatrix4(Q),J.ray.intersectsSphere(B9)===!1)return;for(let W=0;W<$;W++){this.getMatrixAt(W,n6),nQ.multiplyMatrices(Q,n6),z9.matrixWorld=nQ,z9.raycast(J,P7);for(let Y=0,K=P7.length;Y<K;Y++){let X=P7[Y];X.instanceId=W,X.object=this,Z.push(X)}P7.length=0}}setColorAt(J,Z){if(this.instanceColor===null)this.instanceColor=new h7(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Z.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,Z){Z.toArray(this.instanceMatrix.array,J*16)}setMorphAt(J,Z){let Q=Z.morphTargetInfluences,$=Q.length+1;if(this.morphTexture===null)this.morphTexture=new l$(new Float32Array($*this.count),$,this.count,1028,1015);let W=this.morphTexture.source.data.data,Y=0;for(let H=0;H<Q.length;H++)Y+=Q[H];let K=this.geometry.morphTargetsRelative?1:1-Y,X=$*J;W[X]=K,W.set(Q,X+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;return this}}class i7 extends x5{static get type(){return"LineBasicMaterial"}constructor(J){super();this.isLineBasicMaterial=!0,this.color=new P0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var b7=new w,p7=new w,iQ=new X8,_9=new d7,A7=new Z6,uJ=new w,oQ=new w;class d$ extends N8{constructor(J=new U8,Z=new i7){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[0];for(let $=1,W=Z.count;$<W;$++)b7.fromBufferAttribute(Z,$-1),p7.fromBufferAttribute(Z,$),Q[$]=Q[$-1],Q[$]+=b7.distanceTo(p7);J.setAttribute("lineDistance",new e0(Q,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Line.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(A7.copy(Q.boundingSphere),A7.applyMatrix4($),A7.radius+=W,J.ray.intersectsSphere(A7)===!1)return;iQ.copy($).invert(),_9.copy(J.ray).applyMatrix4(iQ);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=this.isLineSegments?2:1,q=Q.index,V=Q.attributes.position;if(q!==null){let U=Math.max(0,Y.start),F=Math.min(q.count,Y.start+Y.count);for(let N=U,R=F-1;N<R;N+=H){let D=q.getX(N),E=q.getX(N+1),M=w7(this,J,_9,X,D,E);if(M)Z.push(M)}if(this.isLineLoop){let N=q.getX(F-1),R=q.getX(U),D=w7(this,J,_9,X,N,R);if(D)Z.push(D)}}else{let U=Math.max(0,Y.start),F=Math.min(V.count,Y.start+Y.count);for(let N=U,R=F-1;N<R;N+=H){let D=w7(this,J,_9,X,N,N+1);if(D)Z.push(D)}if(this.isLineLoop){let N=w7(this,J,_9,X,F-1,U);if(N)Z.push(N)}}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function w7(J,Z,Q,$,W,Y){let K=J.geometry.attributes.position;if(b7.fromBufferAttribute(K,W),p7.fromBufferAttribute(K,Y),Q.distanceSqToSegment(b7,p7,uJ,oQ)>$)return;uJ.applyMatrix4(J.matrixWorld);let H=Z.ray.origin.distanceTo(uJ);if(H<Z.near||H>Z.far)return;return{distance:H,point:oQ.clone().applyMatrix4(J.matrixWorld),index:W,face:null,faceIndex:null,barycoord:null,object:J}}var aQ=new w,rQ=new w;class UZ extends d${constructor(J,Z){super(J,Z);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Z=J.attributes.position,Q=[];for(let $=0,W=Z.count;$<W;$+=2)aQ.fromBufferAttribute(Z,$),rQ.fromBufferAttribute(Z,$+1),Q[$]=$===0?0:Q[$-1],Q[$+1]=Q[$]+aQ.distanceTo(rQ);J.setAttribute("lineDistance",new e0(Q,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class o7 extends x5{static get type(){return"PointsMaterial"}constructor(J){super();this.isPointsMaterial=!0,this.color=new P0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var tQ=new X8,iJ=new d7,I7=new Z6,T7=new w;class g9 extends N8{constructor(J=new U8,Z=new o7){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=Z,this.updateMorphTargets()}copy(J,Z){return super.copy(J,Z),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,Z){let Q=this.geometry,$=this.matrixWorld,W=J.params.Points.threshold,Y=Q.drawRange;if(Q.boundingSphere===null)Q.computeBoundingSphere();if(I7.copy(Q.boundingSphere),I7.applyMatrix4($),I7.radius+=W,J.ray.intersectsSphere(I7)===!1)return;tQ.copy($).invert(),iJ.copy(J.ray).applyMatrix4(tQ);let K=W/((this.scale.x+this.scale.y+this.scale.z)/3),X=K*K,H=Q.index,G=Q.attributes.position;if(H!==null){let V=Math.max(0,Y.start),U=Math.min(H.count,Y.start+Y.count);for(let F=V,N=U;F<N;F++){let R=H.getX(F);T7.fromBufferAttribute(G,R),eQ(T7,R,X,$,J,Z,this)}}else{let V=Math.max(0,Y.start),U=Math.min(G.count,Y.start+Y.count);for(let F=V,N=U;F<N;F++)T7.fromBufferAttribute(G,F),eQ(T7,F,X,$,J,Z,this)}}updateMorphTargets(){let Z=this.geometry.morphAttributes,Q=Object.keys(Z);if(Q.length>0){let $=Z[Q[0]];if($!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,Y=$.length;W<Y;W++){let K=$[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[K]=W}}}}}function eQ(J,Z,Q,$,W,Y,K){let X=iJ.distanceSqToPoint(J);if(X<Q){let H=new w;iJ.closestPointToPoint(J,H),H.applyMatrix4($);let q=W.ray.origin.distanceTo(H);if(q<W.near||q>W.far)return;Y.push({distance:q,distanceToRay:Math.sqrt(X),point:H,index:Z,face:null,faceIndex:null,barycoord:null,object:K})}}class VZ extends h8{constructor(J,Z,Q,$,W,Y,K,X,H){super(J,Z,Q,$,W,Y,K,X,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class F5{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,Z){let Q=this.getUtoTmapping(J);return this.getPoint(Q,Z)}getPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));return Z}getSpacedPoints(J=5){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPointAt(Q/J));return Z}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let Z=[],Q,$=this.getPoint(0),W=0;Z.push(0);for(let Y=1;Y<=J;Y++)Q=this.getPoint(Y/J),W+=Q.distanceTo($),Z.push(W),$=Q;return this.cacheArcLengths=Z,Z}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,Z){let Q=this.getLengths(),$=0,W=Q.length,Y;if(Z)Y=Z;else Y=J*Q[W-1];let K=0,X=W-1,H;while(K<=X)if($=Math.floor(K+(X-K)/2),H=Q[$]-Y,H<0)K=$+1;else if(H>0)X=$-1;else{X=$;break}if($=X,Q[$]===Y)return $/(W-1);let q=Q[$],V=Q[$+1]-q,U=(Y-q)/V;return($+U)/(W-1)}getTangent(J,Z){let $=J-0.0001,W=J+0.0001;if($<0)$=0;if(W>1)W=1;let Y=this.getPoint($),K=this.getPoint(W),X=Z||(Y.isVector2?new o:new w);return X.copy(K).sub(Y).normalize(),X}getTangentAt(J,Z){let Q=this.getUtoTmapping(J);return this.getTangent(Q,Z)}computeFrenetFrames(J,Z){let Q=new w,$=[],W=[],Y=[],K=new w,X=new X8;for(let U=0;U<=J;U++){let F=U/J;$[U]=this.getTangentAt(F,new w)}W[0]=new w,Y[0]=new w;let H=Number.MAX_VALUE,q=Math.abs($[0].x),G=Math.abs($[0].y),V=Math.abs($[0].z);if(q<=H)H=q,Q.set(1,0,0);if(G<=H)H=G,Q.set(0,1,0);if(V<=H)Q.set(0,0,1);K.crossVectors($[0],Q).normalize(),W[0].crossVectors($[0],K),Y[0].crossVectors($[0],W[0]);for(let U=1;U<=J;U++){if(W[U]=W[U-1].clone(),Y[U]=Y[U-1].clone(),K.crossVectors($[U-1],$[U]),K.length()>Number.EPSILON){K.normalize();let F=Math.acos(v8($[U-1].dot($[U]),-1,1));W[U].applyMatrix4(X.makeRotationAxis(K,F))}Y[U].crossVectors($[U],W[U])}if(Z===!0){let U=Math.acos(v8(W[0].dot(W[J]),-1,1));if(U/=J,$[0].dot(K.crossVectors(W[0],W[J]))>0)U=-U;for(let F=1;F<=J;F++)W[F].applyMatrix4(X.makeRotationAxis($[F],U*F)),Y[F].crossVectors($[F],W[F])}return{tangents:$,normals:W,binormals:Y}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class a7 extends F5{constructor(J=0,Z=0,Q=1,$=1,W=0,Y=Math.PI*2,K=!1,X=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=Z,this.xRadius=Q,this.yRadius=$,this.aStartAngle=W,this.aEndAngle=Y,this.aClockwise=K,this.aRotation=X}getPoint(J,Z=new o){let Q=Z,$=Math.PI*2,W=this.aEndAngle-this.aStartAngle,Y=Math.abs(W)<Number.EPSILON;while(W<0)W+=$;while(W>$)W-=$;if(W<Number.EPSILON)if(Y)W=0;else W=$;if(this.aClockwise===!0&&!Y)if(W===$)W=-$;else W=W-$;let K=this.aStartAngle+J*W,X=this.aX+this.xRadius*Math.cos(K),H=this.aY+this.yRadius*Math.sin(K);if(this.aRotation!==0){let q=Math.cos(this.aRotation),G=Math.sin(this.aRotation),V=X-this.aX,U=H-this.aY;X=V*q-U*G+this.aX,H=V*G+U*q+this.aY}return Q.set(X,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class c$ extends a7{constructor(J,Z,Q,$,W,Y){super(J,Z,Q,Q,$,W,Y);this.isArcCurve=!0,this.type="ArcCurve"}}function FZ(){let J=0,Z=0,Q=0,$=0;function W(Y,K,X,H){J=Y,Z=X,Q=-3*Y+3*K-2*X-H,$=2*Y-2*K+X+H}return{initCatmullRom:function(Y,K,X,H,q){W(K,X,q*(X-Y),q*(H-K))},initNonuniformCatmullRom:function(Y,K,X,H,q,G,V){let U=(K-Y)/q-(X-Y)/(q+G)+(X-K)/G,F=(X-K)/G-(H-K)/(G+V)+(H-X)/V;U*=G,F*=G,W(K,X,U,F)},calc:function(Y){let K=Y*Y,X=K*Y;return J+Z*Y+Q*K+$*X}}}var S7=new w,mJ=new FZ,lJ=new FZ,dJ=new FZ;class n$ extends F5{constructor(J=[],Z=!1,Q="centripetal",$=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=Z,this.curveType=Q,this.tension=$}getPoint(J,Z=new w){let Q=Z,$=this.points,W=$.length,Y=(W-(this.closed?0:1))*J,K=Math.floor(Y),X=Y-K;if(this.closed)K+=K>0?0:(Math.floor(Math.abs(K)/W)+1)*W;else if(X===0&&K===W-1)K=W-2,X=1;let H,q;if(this.closed||K>0)H=$[(K-1)%W];else S7.subVectors($[0],$[1]).add($[0]),H=S7;let G=$[K%W],V=$[(K+1)%W];if(this.closed||K+2<W)q=$[(K+2)%W];else S7.subVectors($[W-1],$[W-2]).add($[W-1]),q=S7;if(this.curveType==="centripetal"||this.curveType==="chordal"){let U=this.curveType==="chordal"?0.5:0.25,F=Math.pow(H.distanceToSquared(G),U),N=Math.pow(G.distanceToSquared(V),U),R=Math.pow(V.distanceToSquared(q),U);if(N<0.0001)N=1;if(F<0.0001)F=N;if(R<0.0001)R=N;mJ.initNonuniformCatmullRom(H.x,G.x,V.x,q.x,F,N,R),lJ.initNonuniformCatmullRom(H.y,G.y,V.y,q.y,F,N,R),dJ.initNonuniformCatmullRom(H.z,G.z,V.z,q.z,F,N,R)}else if(this.curveType==="catmullrom")mJ.initCatmullRom(H.x,G.x,V.x,q.x,this.tension),lJ.initCatmullRom(H.y,G.y,V.y,q.y,this.tension),dJ.initCatmullRom(H.z,G.z,V.z,q.z,this.tension);return Q.set(mJ.calc(X),lJ.calc(X),dJ.calc(X)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new w().fromArray($))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function J$(J,Z,Q,$,W){let Y=($-Z)*0.5,K=(W-Q)*0.5,X=J*J,H=J*X;return(2*Q-2*$+Y+K)*H+(-3*Q+3*$-2*Y-K)*X+Y*J+Q}function qH(J,Z){let Q=1-J;return Q*Q*Z}function GH(J,Z){return 2*(1-J)*J*Z}function UH(J,Z){return J*J*Z}function I9(J,Z,Q,$){return qH(J,Z)+GH(J,Q)+UH(J,$)}function VH(J,Z){let Q=1-J;return Q*Q*Q*Z}function FH(J,Z){let Q=1-J;return 3*Q*Q*J*Z}function EH(J,Z){return 3*(1-J)*J*J*Z}function DH(J,Z){return J*J*J*Z}function T9(J,Z,Q,$,W){return VH(J,Z)+FH(J,Q)+EH(J,$)+DH(J,W)}class EZ extends F5{constructor(J=new o,Z=new o,Q=new o,$=new o){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new o){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(T9(J,$.x,W.x,Y.x,K.x),T9(J,$.y,W.y,Y.y,K.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class s$ extends F5{constructor(J=new w,Z=new w,Q=new w,$=new w){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q,this.v3=$}getPoint(J,Z=new w){let Q=Z,$=this.v0,W=this.v1,Y=this.v2,K=this.v3;return Q.set(T9(J,$.x,W.x,Y.x,K.x),T9(J,$.y,W.y,Y.y,K.y),T9(J,$.z,W.z,Y.z,K.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class DZ extends F5{constructor(J=new o,Z=new o){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=Z}getPoint(J,Z=new o){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new o){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class i$ extends F5{constructor(J=new w,Z=new w){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=Z}getPoint(J,Z=new w){let Q=Z;if(J===1)Q.copy(this.v2);else Q.copy(this.v2).sub(this.v1),Q.multiplyScalar(J).add(this.v1);return Q}getPointAt(J,Z){return this.getPoint(J,Z)}getTangent(J,Z=new w){return Z.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,Z){return this.getTangent(J,Z)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class NZ extends F5{constructor(J=new o,Z=new o,Q=new o){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new o){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(I9(J,$.x,W.x,Y.x),I9(J,$.y,W.y,Y.y)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class o$ extends F5{constructor(J=new w,Z=new w,Q=new w){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=Z,this.v2=Q}getPoint(J,Z=new w){let Q=Z,$=this.v0,W=this.v1,Y=this.v2;return Q.set(I9(J,$.x,W.x,Y.x),I9(J,$.y,W.y,Y.y),I9(J,$.z,W.z,Y.z)),Q}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class OZ extends F5{constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,Z=new o){let Q=Z,$=this.points,W=($.length-1)*J,Y=Math.floor(W),K=W-Y,X=$[Y===0?Y:Y-1],H=$[Y],q=$[Y>$.length-2?$.length-1:Y+1],G=$[Y>$.length-3?$.length-1:Y+2];return Q.set(J$(K,X.x,H.x,q.x,G.x),J$(K,X.y,H.y,q.y,G.y)),Q}copy(J){super.copy(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push($.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let Z=0,Q=this.points.length;Z<Q;Z++){let $=this.points[Z];J.points.push($.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let Z=0,Q=J.points.length;Z<Q;Z++){let $=J.points[Z];this.points.push(new o().fromArray($))}return this}}var oJ=Object.freeze({__proto__:null,ArcCurve:c$,CatmullRomCurve3:n$,CubicBezierCurve:EZ,CubicBezierCurve3:s$,EllipseCurve:a7,LineCurve:DZ,LineCurve3:i$,QuadraticBezierCurve:NZ,QuadraticBezierCurve3:o$,SplineCurve:OZ});class a$ extends F5{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),Z=this.curves[this.curves.length-1].getPoint(1);if(!J.equals(Z)){let Q=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oJ[Q](Z,J))}return this}getPoint(J,Z){let Q=J*this.getLength(),$=this.getCurveLengths(),W=0;while(W<$.length){if($[W]>=Q){let Y=$[W]-Q,K=this.curves[W],X=K.getLength(),H=X===0?0:1-Y/X;return K.getPointAt(H,Z)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],Z=0;for(let Q=0,$=this.curves.length;Q<$;Q++)Z+=this.curves[Q].getLength(),J.push(Z);return this.cacheLengths=J,J}getSpacedPoints(J=40){let Z=[];for(let Q=0;Q<=J;Q++)Z.push(this.getPoint(Q/J));if(this.autoClose)Z.push(Z[0]);return Z}getPoints(J=12){let Z=[],Q;for(let $=0,W=this.curves;$<W.length;$++){let Y=W[$],K=Y.isEllipseCurve?J*2:Y.isLineCurve||Y.isLineCurve3?1:Y.isSplineCurve?J*Y.points.length:J,X=Y.getPoints(K);for(let H=0;H<X.length;H++){let q=X[H];if(Q&&Q.equals(q))continue;Z.push(q),Q=q}}if(this.autoClose&&Z.length>1&&!Z[Z.length-1].equals(Z[0]))Z.push(Z[0]);return Z}copy(J){super.copy(J),this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push($.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let Z=0,Q=this.curves.length;Z<Q;Z++){let $=this.curves[Z];J.curves.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let Z=0,Q=J.curves.length;Z<Q;Z++){let $=J.curves[Z];this.curves.push(new oJ[$.type]().fromJSON($))}return this}}class g7 extends a${constructor(J){super();if(this.type="Path",this.currentPoint=new o,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let Z=1,Q=J.length;Z<Q;Z++)this.lineTo(J[Z].x,J[Z].y);return this}moveTo(J,Z){return this.currentPoint.set(J,Z),this}lineTo(J,Z){let Q=new DZ(this.currentPoint.clone(),new o(J,Z));return this.curves.push(Q),this.currentPoint.set(J,Z),this}quadraticCurveTo(J,Z,Q,$){let W=new NZ(this.currentPoint.clone(),new o(J,Z),new o(Q,$));return this.curves.push(W),this.currentPoint.set(Q,$),this}bezierCurveTo(J,Z,Q,$,W,Y){let K=new EZ(this.currentPoint.clone(),new o(J,Z),new o(Q,$),new o(W,Y));return this.curves.push(K),this.currentPoint.set(W,Y),this}splineThru(J){let Z=[this.currentPoint.clone()].concat(J),Q=new OZ(Z);return this.curves.push(Q),this.currentPoint.copy(J[J.length-1]),this}arc(J,Z,Q,$,W,Y){let K=this.currentPoint.x,X=this.currentPoint.y;return this.absarc(J+K,Z+X,Q,$,W,Y),this}absarc(J,Z,Q,$,W,Y){return this.absellipse(J,Z,Q,Q,$,W,Y),this}ellipse(J,Z,Q,$,W,Y,K,X){let H=this.currentPoint.x,q=this.currentPoint.y;return this.absellipse(J+H,Z+q,Q,$,W,Y,K,X),this}absellipse(J,Z,Q,$,W,Y,K,X){let H=new a7(J,Z,Q,$,W,Y,K,X);if(this.curves.length>0){let G=H.getPoint(0);if(!G.equals(this.currentPoint))this.lineTo(G.x,G.y)}this.curves.push(H);let q=H.getPoint(1);return this.currentPoint.copy(q),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class $6 extends U8{constructor(J=[new o(0,-0.5),new o(0.5,0),new o(0,0.5)],Z=12,Q=0,$=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Z,phiStart:Q,phiLength:$},Z=Math.floor(Z),$=v8($,0,Math.PI*2);let W=[],Y=[],K=[],X=[],H=[],q=1/Z,G=new w,V=new o,U=new w,F=new w,N=new w,R=0,D=0;for(let E=0;E<=J.length-1;E++)switch(E){case 0:R=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,U.x=D*1,U.y=-R,U.z=D*0,N.copy(U),U.normalize(),X.push(U.x,U.y,U.z);break;case J.length-1:X.push(N.x,N.y,N.z);break;default:R=J[E+1].x-J[E].x,D=J[E+1].y-J[E].y,U.x=D*1,U.y=-R,U.z=D*0,F.copy(U),U.x+=N.x,U.y+=N.y,U.z+=N.z,U.normalize(),X.push(U.x,U.y,U.z),N.copy(F)}for(let E=0;E<=Z;E++){let M=Q+E*q*$,O=Math.sin(M),L=Math.cos(M);for(let A=0;A<=J.length-1;A++){G.x=J[A].x*O,G.y=J[A].y,G.z=J[A].x*L,Y.push(G.x,G.y,G.z),V.x=E/Z,V.y=A/(J.length-1),K.push(V.x,V.y);let k=X[3*A+0]*O,B=X[3*A+1],S=X[3*A+0]*L;H.push(k,B,S)}}for(let E=0;E<Z;E++)for(let M=0;M<J.length-1;M++){let O=M+E*J.length,L=O,A=O+J.length,k=O+J.length+1,B=O+1;W.push(L,A,B),W.push(k,B,A)}this.setIndex(W),this.setAttribute("position",new e0(Y,3)),this.setAttribute("uv",new e0(K,2)),this.setAttribute("normal",new e0(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $6(J.points,J.segments,J.phiStart,J.phiLength)}}class L5 extends $6{constructor(J=1,Z=1,Q=4,$=8){let W=new g7;W.absarc(0,-Z/2,J,Math.PI*1.5,0),W.absarc(0,Z/2,J,0,Math.PI*0.5);super(W.getPoints(Q),$);this.type="CapsuleGeometry",this.parameters={radius:J,length:Z,capSegments:Q,radialSegments:$}}static fromJSON(J){return new L5(J.radius,J.length,J.capSegments,J.radialSegments)}}class W6 extends U8{constructor(J=1,Z=32,Q=0,$=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:Z,thetaStart:Q,thetaLength:$},Z=Math.max(3,Z);let W=[],Y=[],K=[],X=[],H=new w,q=new o;Y.push(0,0,0),K.push(0,0,1),X.push(0.5,0.5);for(let G=0,V=3;G<=Z;G++,V+=3){let U=Q+G/Z*$;H.x=J*Math.cos(U),H.y=J*Math.sin(U),Y.push(H.x,H.y,H.z),K.push(0,0,1),q.x=(Y[V]/J+1)/2,q.y=(Y[V+1]/J+1)/2,X.push(q.x,q.y)}for(let G=1;G<=Z;G++)W.push(G,G+1,0);this.setIndex(W),this.setAttribute("position",new e0(Y,3)),this.setAttribute("normal",new e0(K,3)),this.setAttribute("uv",new e0(X,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class k8 extends U8{constructor(J=1,Z=1,Q=1,$=32,W=1,Y=!1,K=0,X=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Z,height:Q,radialSegments:$,heightSegments:W,openEnded:Y,thetaStart:K,thetaLength:X};let H=this;$=Math.floor($),W=Math.floor(W);let q=[],G=[],V=[],U=[],F=0,N=[],R=Q/2,D=0;if(E(),Y===!1){if(J>0)M(!0);if(Z>0)M(!1)}this.setIndex(q),this.setAttribute("position",new e0(G,3)),this.setAttribute("normal",new e0(V,3)),this.setAttribute("uv",new e0(U,2));function E(){let O=new w,L=new w,A=0,k=(Z-J)/Q;for(let B=0;B<=W;B++){let S=[],z=B/W,_=z*(Z-J)+J;for(let v=0;v<=$;v++){let x=v/$,h=x*X+K,p=Math.sin(h),n=Math.cos(h);L.x=_*p,L.y=-z*Q+R,L.z=_*n,G.push(L.x,L.y,L.z),O.set(p,k,n).normalize(),V.push(O.x,O.y,O.z),U.push(x,1-z),S.push(F++)}N.push(S)}for(let B=0;B<$;B++)for(let S=0;S<W;S++){let z=N[S][B],_=N[S+1][B],v=N[S+1][B+1],x=N[S][B+1];if(J>0||S!==0)q.push(z,_,x),A+=3;if(Z>0||S!==W-1)q.push(_,v,x),A+=3}H.addGroup(D,A,0),D+=A}function M(O){let L=F,A=new o,k=new w,B=0,S=O===!0?J:Z,z=O===!0?1:-1;for(let v=1;v<=$;v++)G.push(0,R*z,0),V.push(0,z,0),U.push(0.5,0.5),F++;let _=F;for(let v=0;v<=$;v++){let h=v/$*X+K,p=Math.cos(h),n=Math.sin(h);k.x=S*n,k.y=R*z,k.z=S*p,G.push(k.x,k.y,k.z),V.push(0,z,0),A.x=p*0.5+0.5,A.y=n*0.5*z+0.5,U.push(A.x,A.y),F++}for(let v=0;v<$;v++){let x=L+v,h=_+v;if(O===!0)q.push(h,h+1,x);else q.push(h+1,h,x);B+=3}H.addGroup(D,B,O===!0?1:2),D+=B}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new k8(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class w8 extends k8{constructor(J=1,Z=1,Q=32,$=1,W=!1,Y=0,K=Math.PI*2){super(0,J,Z,Q,$,W,Y,K);this.type="ConeGeometry",this.parameters={radius:J,height:Z,radialSegments:Q,heightSegments:$,openEnded:W,thetaStart:Y,thetaLength:K}}static fromJSON(J){return new w8(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class RZ extends U8{constructor(J=[],Z=[],Q=1,$=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:Z,radius:Q,detail:$};let W=[],Y=[];if(K($),H(Q),q(),this.setAttribute("position",new e0(W,3)),this.setAttribute("normal",new e0(W.slice(),3)),this.setAttribute("uv",new e0(Y,2)),$===0)this.computeVertexNormals();else this.normalizeNormals();function K(E){let M=new w,O=new w,L=new w;for(let A=0;A<Z.length;A+=3)U(Z[A+0],M),U(Z[A+1],O),U(Z[A+2],L),X(M,O,L,E)}function X(E,M,O,L){let A=L+1,k=[];for(let B=0;B<=A;B++){k[B]=[];let S=E.clone().lerp(O,B/A),z=M.clone().lerp(O,B/A),_=A-B;for(let v=0;v<=_;v++)if(v===0&&B===A)k[B][v]=S;else k[B][v]=S.clone().lerp(z,v/_)}for(let B=0;B<A;B++)for(let S=0;S<2*(A-B)-1;S++){let z=Math.floor(S/2);if(S%2===0)V(k[B][z+1]),V(k[B+1][z]),V(k[B][z]);else V(k[B][z+1]),V(k[B+1][z+1]),V(k[B+1][z])}}function H(E){let M=new w;for(let O=0;O<W.length;O+=3)M.x=W[O+0],M.y=W[O+1],M.z=W[O+2],M.normalize().multiplyScalar(E),W[O+0]=M.x,W[O+1]=M.y,W[O+2]=M.z}function q(){let E=new w;for(let M=0;M<W.length;M+=3){E.x=W[M+0],E.y=W[M+1],E.z=W[M+2];let O=R(E)/2/Math.PI+0.5,L=D(E)/Math.PI+0.5;Y.push(O,1-L)}F(),G()}function G(){for(let E=0;E<Y.length;E+=6){let M=Y[E+0],O=Y[E+2],L=Y[E+4],A=Math.max(M,O,L),k=Math.min(M,O,L);if(A>0.9&&k<0.1){if(M<0.2)Y[E+0]+=1;if(O<0.2)Y[E+2]+=1;if(L<0.2)Y[E+4]+=1}}}function V(E){W.push(E.x,E.y,E.z)}function U(E,M){let O=E*3;M.x=J[O+0],M.y=J[O+1],M.z=J[O+2]}function F(){let E=new w,M=new w,O=new w,L=new w,A=new o,k=new o,B=new o;for(let S=0,z=0;S<W.length;S+=9,z+=6){E.set(W[S+0],W[S+1],W[S+2]),M.set(W[S+3],W[S+4],W[S+5]),O.set(W[S+6],W[S+7],W[S+8]),A.set(Y[z+0],Y[z+1]),k.set(Y[z+2],Y[z+3]),B.set(Y[z+4],Y[z+5]),L.copy(E).add(M).add(O).divideScalar(3);let _=R(L);N(A,z+0,E,_),N(k,z+2,M,_),N(B,z+4,O,_)}}function N(E,M,O,L){if(L<0&&E.x===1)Y[M]=E.x-1;if(O.x===0&&O.z===0)Y[M]=L/2/Math.PI+0.5}function R(E){return Math.atan2(E.z,-E.x)}function D(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new RZ(J.vertices,J.indices,J.radius,J.details)}}class u9 extends g7{constructor(J){super(J);this.uuid=B5(),this.type="Shape",this.holes=[]}getPointsHoles(J){let Z=[];for(let Q=0,$=this.holes.length;Q<$;Q++)Z[Q]=this.holes[Q].getPoints(J);return Z}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push($.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++){let $=this.holes[Z];J.holes.push($.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let Z=0,Q=J.holes.length;Z<Q;Z++){let $=J.holes[Z];this.holes.push(new g7().fromJSON($))}return this}}var NH={triangulate:function(J,Z,Q=2){let $=Z&&Z.length,W=$?Z[0]*Q:J.length,Y=r$(J,0,W,Q,!0),K=[];if(!Y||Y.next===Y.prev)return K;let X,H,q,G,V,U,F;if($)Y=BH(J,Z,Y,Q);if(J.length>80*Q){X=q=J[0],H=G=J[1];for(let N=Q;N<W;N+=Q){if(V=J[N],U=J[N+1],V<X)X=V;if(U<H)H=U;if(V>q)q=V;if(U>G)G=U}F=Math.max(q-X,G-H),F=F!==0?32767/F:0}return y9(Y,K,Q,X,H,F,0),K}};function r$(J,Z,Q,$,W){let Y,K;if(W===vH(J,Z,Q,$)>0)for(Y=Z;Y<Q;Y+=$)K=Z$(Y,J[Y],J[Y+1],K);else for(Y=Q-$;Y>=Z;Y-=$)K=Z$(Y,J[Y],J[Y+1],K);if(K&&r7(K,K.next))h9(K),K=K.next;return K}function O6(J,Z){if(!J)return J;if(!Z)Z=J;let Q=J,$;do if($=!1,!Q.steiner&&(r7(Q,Q.next)||M8(Q.prev,Q,Q.next)===0)){if(h9(Q),Q=Z=Q.prev,Q===Q.next)break;$=!0}else Q=Q.next;while($||Q!==Z);return Z}function y9(J,Z,Q,$,W,Y,K){if(!J)return;if(!K&&Y)PH(J,$,W,Y);let X=J,H,q;while(J.prev!==J.next){if(H=J.prev,q=J.next,Y?RH(J,$,W,Y):OH(J)){Z.push(H.i/Q|0),Z.push(J.i/Q|0),Z.push(q.i/Q|0),h9(J),J=q.next,X=q.next;continue}if(J=q,J===X){if(!K)y9(O6(J),Z,Q,$,W,Y,1);else if(K===1)J=MH(O6(J),Z,Q),y9(J,Z,Q,$,W,Y,2);else if(K===2)zH(J,Z,Q,$,W,Y);break}}}function OH(J){let Z=J.prev,Q=J,$=J.next;if(M8(Z,Q,$)>=0)return!1;let W=Z.x,Y=Q.x,K=$.x,X=Z.y,H=Q.y,q=$.y,G=W<Y?W<K?W:K:Y<K?Y:K,V=X<H?X<q?X:q:H<q?H:q,U=W>Y?W>K?W:K:Y>K?Y:K,F=X>H?X>q?X:q:H>q?H:q,N=$.next;while(N!==Z){if(N.x>=G&&N.x<=U&&N.y>=V&&N.y<=F&&i6(W,X,Y,H,K,q,N.x,N.y)&&M8(N.prev,N,N.next)>=0)return!1;N=N.next}return!0}function RH(J,Z,Q,$){let W=J.prev,Y=J,K=J.next;if(M8(W,Y,K)>=0)return!1;let X=W.x,H=Y.x,q=K.x,G=W.y,V=Y.y,U=K.y,F=X<H?X<q?X:q:H<q?H:q,N=G<V?G<U?G:U:V<U?V:U,R=X>H?X>q?X:q:H>q?H:q,D=G>V?G>U?G:U:V>U?V:U,E=aJ(F,N,Z,Q,$),M=aJ(R,D,Z,Q,$),O=J.prevZ,L=J.nextZ;while(O&&O.z>=E&&L&&L.z<=M){if(O.x>=F&&O.x<=R&&O.y>=N&&O.y<=D&&O!==W&&O!==K&&i6(X,G,H,V,q,U,O.x,O.y)&&M8(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,L.x>=F&&L.x<=R&&L.y>=N&&L.y<=D&&L!==W&&L!==K&&i6(X,G,H,V,q,U,L.x,L.y)&&M8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}while(O&&O.z>=E){if(O.x>=F&&O.x<=R&&O.y>=N&&O.y<=D&&O!==W&&O!==K&&i6(X,G,H,V,q,U,O.x,O.y)&&M8(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(L&&L.z<=M){if(L.x>=F&&L.x<=R&&L.y>=N&&L.y<=D&&L!==W&&L!==K&&i6(X,G,H,V,q,U,L.x,L.y)&&M8(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function MH(J,Z,Q){let $=J;do{let W=$.prev,Y=$.next.next;if(!r7(W,Y)&&t$(W,$,$.next,Y)&&x9(W,Y)&&x9(Y,W))Z.push(W.i/Q|0),Z.push($.i/Q|0),Z.push(Y.i/Q|0),h9($),h9($.next),$=J=Y;$=$.next}while($!==J);return O6($)}function zH(J,Z,Q,$,W,Y){let K=J;do{let X=K.next.next;while(X!==K.prev){if(K.i!==X.i&&IH(K,X)){let H=e$(K,X);K=O6(K,K.next),H=O6(H,H.next),y9(K,Z,Q,$,W,Y,0),y9(H,Z,Q,$,W,Y,0);return}X=X.next}K=K.next}while(K!==J)}function BH(J,Z,Q,$){let W=[],Y,K,X,H,q;for(Y=0,K=Z.length;Y<K;Y++){if(X=Z[Y]*$,H=Y<K-1?Z[Y+1]*$:J.length,q=r$(J,X,H,$,!1),q===q.next)q.steiner=!0;W.push(wH(q))}W.sort(_H);for(Y=0;Y<W.length;Y++)Q=LH(W[Y],Q);return Q}function _H(J,Z){return J.x-Z.x}function LH(J,Z){let Q=CH(J,Z);if(!Q)return Z;let $=e$(Q,J);return O6($,$.next),O6(Q,Q.next)}function CH(J,Z){let Q=Z,$=-1/0,W,Y=J.x,K=J.y;do{if(K<=Q.y&&K>=Q.next.y&&Q.next.y!==Q.y){let U=Q.x+(K-Q.y)*(Q.next.x-Q.x)/(Q.next.y-Q.y);if(U<=Y&&U>$){if($=U,W=Q.x<Q.next.x?Q:Q.next,U===Y)return W}}Q=Q.next}while(Q!==Z);if(!W)return null;let X=W,H=W.x,q=W.y,G=1/0,V;Q=W;do{if(Y>=Q.x&&Q.x>=H&&Y!==Q.x&&i6(K<q?Y:$,K,H,q,K<q?$:Y,K,Q.x,Q.y)){if(V=Math.abs(K-Q.y)/(Y-Q.x),x9(Q,J)&&(V<G||V===G&&(Q.x>W.x||Q.x===W.x&&kH(W,Q))))W=Q,G=V}Q=Q.next}while(Q!==X);return W}function kH(J,Z){return M8(J.prev,J,Z.prev)<0&&M8(Z.next,J,J.next)<0}function PH(J,Z,Q,$){let W=J;do{if(W.z===0)W.z=aJ(W.x,W.y,Z,Q,$);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,AH(W)}function AH(J){let Z,Q,$,W,Y,K,X,H,q=1;do{Q=J,J=null,Y=null,K=0;while(Q){K++,$=Q,X=0;for(Z=0;Z<q;Z++)if(X++,$=$.nextZ,!$)break;H=q;while(X>0||H>0&&$){if(X!==0&&(H===0||!$||Q.z<=$.z))W=Q,Q=Q.nextZ,X--;else W=$,$=$.nextZ,H--;if(Y)Y.nextZ=W;else J=W;W.prevZ=Y,Y=W}Q=$}Y.nextZ=null,q*=2}while(K>1);return J}function aJ(J,Z,Q,$,W){return J=(J-Q)*W|0,Z=(Z-$)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,Z=(Z|Z<<8)&16711935,Z=(Z|Z<<4)&252645135,Z=(Z|Z<<2)&858993459,Z=(Z|Z<<1)&1431655765,J|Z<<1}function wH(J){let Z=J,Q=J;do{if(Z.x<Q.x||Z.x===Q.x&&Z.y<Q.y)Q=Z;Z=Z.next}while(Z!==J);return Q}function i6(J,Z,Q,$,W,Y,K,X){return(W-K)*(Z-X)>=(J-K)*(Y-X)&&(J-K)*($-X)>=(Q-K)*(Z-X)&&(Q-K)*(Y-X)>=(W-K)*($-X)}function IH(J,Z){return J.next.i!==Z.i&&J.prev.i!==Z.i&&!TH(J,Z)&&(x9(J,Z)&&x9(Z,J)&&SH(J,Z)&&(M8(J.prev,J,Z.prev)||M8(J,Z.prev,Z))||r7(J,Z)&&M8(J.prev,J,J.next)>0&&M8(Z.prev,Z,Z.next)>0)}function M8(J,Z,Q){return(Z.y-J.y)*(Q.x-Z.x)-(Z.x-J.x)*(Q.y-Z.y)}function r7(J,Z){return J.x===Z.x&&J.y===Z.y}function t$(J,Z,Q,$){let W=j7(M8(J,Z,Q)),Y=j7(M8(J,Z,$)),K=j7(M8(Q,$,J)),X=j7(M8(Q,$,Z));if(W!==Y&&K!==X)return!0;if(W===0&&v7(J,Q,Z))return!0;if(Y===0&&v7(J,$,Z))return!0;if(K===0&&v7(Q,J,$))return!0;if(X===0&&v7(Q,Z,$))return!0;return!1}function v7(J,Z,Q){return Z.x<=Math.max(J.x,Q.x)&&Z.x>=Math.min(J.x,Q.x)&&Z.y<=Math.max(J.y,Q.y)&&Z.y>=Math.min(J.y,Q.y)}function j7(J){return J>0?1:J<0?-1:0}function TH(J,Z){let Q=J;do{if(Q.i!==J.i&&Q.next.i!==J.i&&Q.i!==Z.i&&Q.next.i!==Z.i&&t$(Q,Q.next,J,Z))return!0;Q=Q.next}while(Q!==J);return!1}function x9(J,Z){return M8(J.prev,J,J.next)<0?M8(J,Z,J.next)>=0&&M8(J,J.prev,Z)>=0:M8(J,Z,J.prev)<0||M8(J,J.next,Z)<0}function SH(J,Z){let Q=J,$=!1,W=(J.x+Z.x)/2,Y=(J.y+Z.y)/2;do{if(Q.y>Y!==Q.next.y>Y&&Q.next.y!==Q.y&&W<(Q.next.x-Q.x)*(Y-Q.y)/(Q.next.y-Q.y)+Q.x)$=!$;Q=Q.next}while(Q!==J);return $}function e$(J,Z){let Q=new rJ(J.i,J.x,J.y),$=new rJ(Z.i,Z.x,Z.y),W=J.next,Y=Z.prev;return J.next=Z,Z.prev=J,Q.next=W,W.prev=Q,$.next=Q,Q.prev=$,Y.next=$,$.prev=Y,$}function Z$(J,Z,Q,$){let W=new rJ(J,Z,Q);if(!$)W.prev=W,W.next=W;else W.next=$.next,W.prev=$,$.next.prev=W,$.next=W;return W}function h9(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function rJ(J,Z,Q){this.i=J,this.x=Z,this.y=Q,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vH(J,Z,Q,$){let W=0;for(let Y=Z,K=Q-$;Y<Q;Y+=$)W+=(J[K]-J[Y])*(J[Y+1]+J[K+1]),K=Y;return W}class S9{static area(J){let Z=J.length,Q=0;for(let $=Z-1,W=0;W<Z;$=W++)Q+=J[$].x*J[W].y-J[W].x*J[$].y;return Q*0.5}static isClockWise(J){return S9.area(J)<0}static triangulateShape(J,Z){let Q=[],$=[],W=[];Q$(J),$$(Q,J);let Y=J.length;Z.forEach(Q$);for(let X=0;X<Z.length;X++)$.push(Y),Y+=Z[X].length,$$(Q,Z[X]);let K=NH.triangulate(Q,$);for(let X=0;X<K.length;X+=3)W.push(K.slice(X,X+3));return W}}function Q$(J){let Z=J.length;if(Z>2&&J[Z-1].equals(J[0]))J.pop()}function $$(J,Z){for(let Q=0;Q<Z.length;Q++)J.push(Z[Q].x),J.push(Z[Q].y)}class m9 extends U8{constructor(J=new u9([new o(0.5,0.5),new o(-0.5,0.5),new o(-0.5,-0.5),new o(0.5,-0.5)]),Z={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:Z},J=Array.isArray(J)?J:[J];let Q=this,$=[],W=[];for(let K=0,X=J.length;K<X;K++){let H=J[K];Y(H)}this.setAttribute("position",new e0($,3)),this.setAttribute("uv",new e0(W,2)),this.computeVertexNormals();function Y(K){let X=[],H=Z.curveSegments!==void 0?Z.curveSegments:12,q=Z.steps!==void 0?Z.steps:1,G=Z.depth!==void 0?Z.depth:1,V=Z.bevelEnabled!==void 0?Z.bevelEnabled:!0,U=Z.bevelThickness!==void 0?Z.bevelThickness:0.2,F=Z.bevelSize!==void 0?Z.bevelSize:U-0.1,N=Z.bevelOffset!==void 0?Z.bevelOffset:0,R=Z.bevelSegments!==void 0?Z.bevelSegments:3,D=Z.extrudePath,E=Z.UVGenerator!==void 0?Z.UVGenerator:jH,M,O=!1,L,A,k,B;if(D)M=D.getSpacedPoints(q),O=!0,V=!1,L=D.computeFrenetFrames(q,!1),A=new w,k=new w,B=new w;if(!V)R=0,U=0,F=0,N=0;let S=K.extractPoints(H),z=S.shape,_=S.holes;if(!S9.isClockWise(z)){z=z.reverse();for(let s=0,Z0=_.length;s<Z0;s++){let I=_[s];if(S9.isClockWise(I))_[s]=I.reverse()}}let x=S9.triangulateShape(z,_),h=z;for(let s=0,Z0=_.length;s<Z0;s++){let I=_[s];z=z.concat(I)}function p(s,Z0,I){if(!Z0)console.error("THREE.ExtrudeGeometry: vec does not exist");return s.clone().addScaledVector(Z0,I)}let n=z.length,m=x.length;function r(s,Z0,I){let R0,U0,I0,Y0=s.x-Z0.x,g0=s.y-Z0.y,L0=I.x-s.x,A0=I.y-s.y,T=Y0*Y0+g0*g0,C=Y0*A0-g0*L0;if(Math.abs(C)>Number.EPSILON){let b=Math.sqrt(T),e=Math.sqrt(L0*L0+A0*A0),Q0=Z0.x-g0/b,i=Z0.y+Y0/b,h0=I.x-A0/e,O0=I.y+L0/e,_0=((h0-Q0)*A0-(O0-i)*L0)/(Y0*A0-g0*L0);R0=Q0+Y0*_0-s.x,U0=i+g0*_0-s.y;let m0=R0*R0+U0*U0;if(m0<=2)return new o(R0,U0);else I0=Math.sqrt(m0/2)}else{let b=!1;if(Y0>Number.EPSILON){if(L0>Number.EPSILON)b=!0}else if(Y0<-Number.EPSILON){if(L0<-Number.EPSILON)b=!0}else if(Math.sign(g0)===Math.sign(A0))b=!0;if(b)R0=-g0,U0=Y0,I0=Math.sqrt(T);else R0=Y0,U0=g0,I0=Math.sqrt(T/2)}return new o(R0/I0,U0/I0)}let l=[];for(let s=0,Z0=h.length,I=Z0-1,R0=s+1;s<Z0;s++,I++,R0++){if(I===Z0)I=0;if(R0===Z0)R0=0;l[s]=r(h[s],h[I],h[R0])}let E0=[],D0,f0=l.concat();for(let s=0,Z0=_.length;s<Z0;s++){let I=_[s];D0=[];for(let R0=0,U0=I.length,I0=U0-1,Y0=R0+1;R0<U0;R0++,I0++,Y0++){if(I0===U0)I0=0;if(Y0===U0)Y0=0;D0[R0]=r(I[R0],I[I0],I[Y0])}E0.push(D0),f0=f0.concat(D0)}for(let s=0;s<R;s++){let Z0=s/R,I=U*Math.cos(Z0*Math.PI/2),R0=F*Math.sin(Z0*Math.PI/2)+N;for(let U0=0,I0=h.length;U0<I0;U0++){let Y0=p(h[U0],l[U0],R0);$0(Y0.x,Y0.y,-I)}for(let U0=0,I0=_.length;U0<I0;U0++){let Y0=_[U0];D0=E0[U0];for(let g0=0,L0=Y0.length;g0<L0;g0++){let A0=p(Y0[g0],D0[g0],R0);$0(A0.x,A0.y,-I)}}}let d0=F+N;for(let s=0;s<n;s++){let Z0=V?p(z[s],f0[s],d0):z[s];if(!O)$0(Z0.x,Z0.y,0);else k.copy(L.normals[0]).multiplyScalar(Z0.x),A.copy(L.binormals[0]).multiplyScalar(Z0.y),B.copy(M[0]).add(k).add(A),$0(B.x,B.y,B.z)}for(let s=1;s<=q;s++)for(let Z0=0;Z0<n;Z0++){let I=V?p(z[Z0],f0[Z0],d0):z[Z0];if(!O)$0(I.x,I.y,G/q*s);else k.copy(L.normals[s]).multiplyScalar(I.x),A.copy(L.binormals[s]).multiplyScalar(I.y),B.copy(M[s]).add(k).add(A),$0(B.x,B.y,B.z)}for(let s=R-1;s>=0;s--){let Z0=s/R,I=U*Math.cos(Z0*Math.PI/2),R0=F*Math.sin(Z0*Math.PI/2)+N;for(let U0=0,I0=h.length;U0<I0;U0++){let Y0=p(h[U0],l[U0],R0);$0(Y0.x,Y0.y,G+I)}for(let U0=0,I0=_.length;U0<I0;U0++){let Y0=_[U0];D0=E0[U0];for(let g0=0,L0=Y0.length;g0<L0;g0++){let A0=p(Y0[g0],D0[g0],R0);if(!O)$0(A0.x,A0.y,G+I);else $0(A0.x,A0.y+M[q-1].y,M[q-1].x+I)}}}a(),X0();function a(){let s=$.length/3;if(V){let Z0=0,I=n*Z0;for(let R0=0;R0<m;R0++){let U0=x[R0];d(U0[2]+I,U0[1]+I,U0[0]+I)}Z0=q+R*2,I=n*Z0;for(let R0=0;R0<m;R0++){let U0=x[R0];d(U0[0]+I,U0[1]+I,U0[2]+I)}}else{for(let Z0=0;Z0<m;Z0++){let I=x[Z0];d(I[2],I[1],I[0])}for(let Z0=0;Z0<m;Z0++){let I=x[Z0];d(I[0]+n*q,I[1]+n*q,I[2]+n*q)}}Q.addGroup(s,$.length/3-s,0)}function X0(){let s=$.length/3,Z0=0;c(h,Z0),Z0+=h.length;for(let I=0,R0=_.length;I<R0;I++){let U0=_[I];c(U0,Z0),Z0+=U0.length}Q.addGroup(s,$.length/3-s,1)}function c(s,Z0){let I=s.length;while(--I>=0){let R0=I,U0=I-1;if(U0<0)U0=s.length-1;for(let I0=0,Y0=q+R*2;I0<Y0;I0++){let g0=n*I0,L0=n*(I0+1),A0=Z0+R0+g0,T=Z0+U0+g0,C=Z0+U0+L0,b=Z0+R0+L0;K0(A0,T,C,b)}}}function $0(s,Z0,I){X.push(s),X.push(Z0),X.push(I)}function d(s,Z0,I){W0(s),W0(Z0),W0(I);let R0=$.length/3,U0=E.generateTopUV(Q,$,R0-3,R0-2,R0-1);w0(U0[0]),w0(U0[1]),w0(U0[2])}function K0(s,Z0,I,R0){W0(s),W0(Z0),W0(R0),W0(Z0),W0(I),W0(R0);let U0=$.length/3,I0=E.generateSideWallUV(Q,$,U0-6,U0-3,U0-2,U0-1);w0(I0[0]),w0(I0[1]),w0(I0[3]),w0(I0[1]),w0(I0[2]),w0(I0[3])}function W0(s){$.push(X[s*3+0]),$.push(X[s*3+1]),$.push(X[s*3+2])}function w0(s){W.push(s.x),W.push(s.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),Z=this.parameters.shapes,Q=this.parameters.options;return fH(Z,Q,J)}static fromJSON(J,Z){let Q=[];for(let W=0,Y=J.shapes.length;W<Y;W++){let K=Z[J.shapes[W]];Q.push(K)}let $=J.options.extrudePath;if($!==void 0)J.options.extrudePath=new oJ[$.type]().fromJSON($);return new m9(Q,J.options)}}var jH={generateTopUV:function(J,Z,Q,$,W){let Y=Z[Q*3],K=Z[Q*3+1],X=Z[$*3],H=Z[$*3+1],q=Z[W*3],G=Z[W*3+1];return[new o(Y,K),new o(X,H),new o(q,G)]},generateSideWallUV:function(J,Z,Q,$,W,Y){let K=Z[Q*3],X=Z[Q*3+1],H=Z[Q*3+2],q=Z[$*3],G=Z[$*3+1],V=Z[$*3+2],U=Z[W*3],F=Z[W*3+1],N=Z[W*3+2],R=Z[Y*3],D=Z[Y*3+1],E=Z[Y*3+2];if(Math.abs(X-G)<Math.abs(K-q))return[new o(K,1-H),new o(q,1-V),new o(U,1-N),new o(R,1-E)];else return[new o(X,1-H),new o(G,1-V),new o(F,1-N),new o(D,1-E)]}};function fH(J,Z,Q){if(Q.shapes=[],Array.isArray(J))for(let $=0,W=J.length;$<W;$++){let Y=J[$];Q.shapes.push(Y.uuid)}else Q.shapes.push(J.uuid);if(Q.options=Object.assign({},Z),Z.extrudePath!==void 0)Q.options.extrudePath=Z.extrudePath.toJSON();return Q}class l9 extends RZ{constructor(J=1,Z=0){let Q=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],$=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Q,$,J,Z);this.type="OctahedronGeometry",this.parameters={radius:J,detail:Z}}static fromJSON(J){return new l9(J.radius,J.detail)}}class $8 extends U8{constructor(J=1,Z=32,Q=16,$=0,W=Math.PI*2,Y=0,K=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:Z,heightSegments:Q,phiStart:$,phiLength:W,thetaStart:Y,thetaLength:K},Z=Math.max(3,Math.floor(Z)),Q=Math.max(2,Math.floor(Q));let X=Math.min(Y+K,Math.PI),H=0,q=[],G=new w,V=new w,U=[],F=[],N=[],R=[];for(let D=0;D<=Q;D++){let E=[],M=D/Q,O=0;if(D===0&&Y===0)O=0.5/Z;else if(D===Q&&X===Math.PI)O=-0.5/Z;for(let L=0;L<=Z;L++){let A=L/Z;G.x=-J*Math.cos($+A*W)*Math.sin(Y+M*K),G.y=J*Math.cos(Y+M*K),G.z=J*Math.sin($+A*W)*Math.sin(Y+M*K),F.push(G.x,G.y,G.z),V.copy(G).normalize(),N.push(V.x,V.y,V.z),R.push(A+O,1-M),E.push(H++)}q.push(E)}for(let D=0;D<Q;D++)for(let E=0;E<Z;E++){let M=q[D][E+1],O=q[D][E],L=q[D+1][E],A=q[D+1][E+1];if(D!==0||Y>0)U.push(M,O,A);if(D!==Q-1||X<Math.PI)U.push(O,L,A)}this.setIndex(U),this.setAttribute("position",new e0(F,3)),this.setAttribute("normal",new e0(N,3)),this.setAttribute("uv",new e0(R,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $8(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class L8 extends U8{constructor(J=1,Z=0.4,Q=12,$=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:Z,radialSegments:Q,tubularSegments:$,arc:W},Q=Math.floor(Q),$=Math.floor($);let Y=[],K=[],X=[],H=[],q=new w,G=new w,V=new w;for(let U=0;U<=Q;U++)for(let F=0;F<=$;F++){let N=F/$*W,R=U/Q*Math.PI*2;G.x=(J+Z*Math.cos(R))*Math.cos(N),G.y=(J+Z*Math.cos(R))*Math.sin(N),G.z=Z*Math.sin(R),K.push(G.x,G.y,G.z),q.x=J*Math.cos(N),q.y=J*Math.sin(N),V.subVectors(G,q).normalize(),X.push(V.x,V.y,V.z),H.push(F/$),H.push(U/Q)}for(let U=1;U<=Q;U++)for(let F=1;F<=$;F++){let N=($+1)*U+F-1,R=($+1)*(U-1)+F-1,D=($+1)*(U-1)+F,E=($+1)*U+F;Y.push(N,R,E),Y.push(R,D,E)}this.setIndex(Y),this.setAttribute("position",new e0(K,3)),this.setAttribute("normal",new e0(X,3)),this.setAttribute("uv",new e0(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new L8(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class MZ extends _8{static get type(){return"RawShaderMaterial"}constructor(J){super(J);this.isRawShaderMaterial=!0}}class r0 extends x5{static get type(){return"MeshStandardMaterial"}constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new P0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new P0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _5,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}function f7(J,Z,Q){if(!J||!Q&&J.constructor===Z)return J;if(typeof Z.BYTES_PER_ELEMENT==="number")return new Z(J);return Array.prototype.slice.call(J)}function yH(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}class d9{constructor(J,Z,Q,$){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=$!==void 0?$:new Z.constructor(Q),this.sampleValues=Z,this.valueSize=Q,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Z=this.parameterPositions,Q=this._cachedIndex,$=Z[Q],W=Z[Q-1];Q:{J:{let Y;Z:{$:if(!(J<$)){for(let K=Q+2;;){if($===void 0){if(J<W)break $;return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}if(Q===K)break;if(W=$,$=Z[++Q],J<$)break J}Y=Z.length;break Z}if(!(J>=W)){let K=Z[1];if(J<K)Q=2,W=K;for(let X=Q-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===X)break;if($=W,W=Z[--Q-1],J>=W)break J}Y=Q,Q=0;break Z}break Q}while(Q<Y){let K=Q+Y>>>1;if(J<Z[K])Y=K;else Q=K+1}if($=Z[Q],W=Z[Q-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===void 0)return Q=Z.length,this._cachedIndex=Q,this.copySampleValue_(Q-1)}this._cachedIndex=Q,this.intervalChanged_(Q,W,$)}return this.interpolate_(Q,W,J,$)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Z=this.resultBuffer,Q=this.sampleValues,$=this.valueSize,W=J*$;for(let Y=0;Y!==$;++Y)Z[Y]=Q[W+Y];return Z}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class JW extends d9{constructor(J,Z,Q,$){super(J,Z,Q,$);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Z,Q){let $=this.parameterPositions,W=J-2,Y=J+1,K=$[W],X=$[Y];if(K===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,K=2*Z-Q;break;case 2402:W=$.length-2,K=Z+$[W]-$[W+1];break;default:W=J,K=Q}if(X===void 0)switch(this.getSettings_().endingEnd){case 2401:Y=J,X=2*Q-Z;break;case 2402:Y=1,X=Q+$[1]-$[0];break;default:Y=J-1,X=Z}let H=(Q-Z)*0.5,q=this.valueSize;this._weightPrev=H/(Z-K),this._weightNext=H/(X-Q),this._offsetPrev=W*q,this._offsetNext=Y*q}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=this._offsetPrev,G=this._offsetNext,V=this._weightPrev,U=this._weightNext,F=(Q-Z)/($-Z),N=F*F,R=N*F,D=-V*R+2*V*N-V*F,E=(1+V)*R+(-1.5-2*V)*N+(-0.5+V)*F+1,M=(-1-U)*R+(1.5+U)*N+0.5*F,O=U*R-U*N;for(let L=0;L!==K;++L)W[L]=D*Y[q+L]+E*Y[H+L]+M*Y[X+L]+O*Y[G+L];return W}}class ZW extends d9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=J*K,H=X-K,q=(Q-Z)/($-Z),G=1-q;for(let V=0;V!==K;++V)W[V]=Y[H+V]*G+Y[X+V]*q;return W}}class QW extends d9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J){return this.copySampleValue_(J-1)}}class C5{constructor(J,Z,Q,$){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Z===void 0||Z.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=f7(Z,this.TimeBufferType),this.values=f7(Q,this.ValueBufferType),this.setInterpolation($||this.DefaultInterpolation)}static toJSON(J){let Z=J.constructor,Q;if(Z.toJSON!==this.toJSON)Q=Z.toJSON(J);else{Q={name:J.name,times:f7(J.times,Array),values:f7(J.values,Array)};let $=J.getInterpolation();if($!==J.DefaultInterpolation)Q.interpolation=$}return Q.type=J.ValueTypeName,Q}InterpolantFactoryMethodDiscrete(J){return new QW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new ZW(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new JW(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let Z;switch(J){case 2300:Z=this.InterpolantFactoryMethodDiscrete;break;case 2301:Z=this.InterpolantFactoryMethodLinear;break;case 2302:Z=this.InterpolantFactoryMethodSmooth;break}if(Z===void 0){let Q="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Q);return console.warn("THREE.KeyframeTrack:",Q),this}return this.createInterpolant=Z,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]+=J}return this}scale(J){if(J!==1){let Z=this.times;for(let Q=0,$=Z.length;Q!==$;++Q)Z[Q]*=J}return this}trim(J,Z){let Q=this.times,$=Q.length,W=0,Y=$-1;while(W!==$&&Q[W]<J)++W;while(Y!==-1&&Q[Y]>Z)--Y;if(++Y,W!==0||Y!==$){if(W>=Y)Y=Math.max(Y,1),W=Y-1;let K=this.getValueSize();this.times=Q.slice(W,Y),this.values=this.values.slice(W*K,Y*K)}return this}validate(){let J=!0,Z=this.getValueSize();if(Z-Math.floor(Z)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Q=this.times,$=this.values,W=Q.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let Y=null;for(let K=0;K!==W;K++){let X=Q[K];if(typeof X==="number"&&isNaN(X)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,K,X),J=!1;break}if(Y!==null&&Y>X){console.error("THREE.KeyframeTrack: Out of order keys.",this,K,X,Y),J=!1;break}Y=X}if($!==void 0){if(yH($))for(let K=0,X=$.length;K!==X;++K){let H=$[K];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,K,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Z=this.values.slice(),Q=this.getValueSize(),$=this.getInterpolation()===2302,W=J.length-1,Y=1;for(let K=1;K<W;++K){let X=!1,H=J[K],q=J[K+1];if(H!==q&&(K!==1||H!==J[0]))if(!$){let G=K*Q,V=G-Q,U=G+Q;for(let F=0;F!==Q;++F){let N=Z[G+F];if(N!==Z[V+F]||N!==Z[U+F]){X=!0;break}}}else X=!0;if(X){if(K!==Y){J[Y]=J[K];let G=K*Q,V=Y*Q;for(let U=0;U!==Q;++U)Z[V+U]=Z[G+U]}++Y}}if(W>0){J[Y]=J[W];for(let K=W*Q,X=Y*Q,H=0;H!==Q;++H)Z[X+H]=Z[K+H];++Y}if(Y!==J.length)this.times=J.slice(0,Y),this.values=Z.slice(0,Y*Q);else this.times=J,this.values=Z;return this}clone(){let J=this.times.slice(),Z=this.values.slice(),$=new this.constructor(this.name,J,Z);return $.createInterpolant=this.createInterpolant,$}}C5.prototype.TimeBufferType=Float32Array;C5.prototype.ValueBufferType=Float32Array;C5.prototype.DefaultInterpolation=2301;class J9 extends C5{constructor(J,Z,Q){super(J,Z,Q)}}J9.prototype.ValueTypeName="bool";J9.prototype.ValueBufferType=Array;J9.prototype.DefaultInterpolation=2300;J9.prototype.InterpolantFactoryMethodLinear=void 0;J9.prototype.InterpolantFactoryMethodSmooth=void 0;class $W extends C5{}$W.prototype.ValueTypeName="color";class WW extends C5{}WW.prototype.ValueTypeName="number";class YW extends d9{constructor(J,Z,Q,$){super(J,Z,Q,$)}interpolate_(J,Z,Q,$){let W=this.resultBuffer,Y=this.sampleValues,K=this.valueSize,X=(Q-Z)/($-Z),H=J*K;for(let q=H+K;H!==q;H+=4)M6.slerpFlat(W,0,Y,H-K,Y,H,X);return W}}class zZ extends C5{InterpolantFactoryMethodLinear(J){return new YW(this.times,this.values,this.getValueSize(),J)}}zZ.prototype.ValueTypeName="quaternion";zZ.prototype.InterpolantFactoryMethodSmooth=void 0;class Z9 extends C5{constructor(J,Z,Q){super(J,Z,Q)}}Z9.prototype.ValueTypeName="string";Z9.prototype.ValueBufferType=Array;Z9.prototype.DefaultInterpolation=2300;Z9.prototype.InterpolantFactoryMethodLinear=void 0;Z9.prototype.InterpolantFactoryMethodSmooth=void 0;class KW extends C5{}KW.prototype.ValueTypeName="vector";class XW{constructor(J,Z,Q){let $=this,W=!1,Y=0,K=0,X=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Z,this.onError=Q,this.itemStart=function(q){if(K++,W===!1){if($.onStart!==void 0)$.onStart(q,Y,K)}W=!0},this.itemEnd=function(q){if(Y++,$.onProgress!==void 0)$.onProgress(q,Y,K);if(Y===K){if(W=!1,$.onLoad!==void 0)$.onLoad()}},this.itemError=function(q){if($.onError!==void 0)$.onError(q)},this.resolveURL=function(q){if(X)return X(q);return q},this.setURLModifier=function(q){return X=q,this},this.addHandler=function(q,G){return H.push(q,G),this},this.removeHandler=function(q){let G=H.indexOf(q);if(G!==-1)H.splice(G,2);return this},this.getHandler=function(q){for(let G=0,V=H.length;G<V;G+=2){let U=H[G],F=H[G+1];if(U.global)U.lastIndex=0;if(U.test(q))return F}return null}}}var xH=new XW;class HW{constructor(J){this.manager=J!==void 0?J:xH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,Z){let Q=this;return new Promise(function($,W){Q.load(J,$,Z,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}HW.DEFAULT_MATERIAL_NAME="__DEFAULT";class t7 extends N8{constructor(J,Z=1){super();this.isLight=!0,this.type="Light",this.color=new P0(J),this.intensity=Z}dispose(){}copy(J,Z){return super.copy(J,Z),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let Z=super.toJSON(J);if(Z.object.color=this.color.getHex(),Z.object.intensity=this.intensity,this.groundColor!==void 0)Z.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Z.object.distance=this.distance;if(this.angle!==void 0)Z.object.angle=this.angle;if(this.decay!==void 0)Z.object.decay=this.decay;if(this.penumbra!==void 0)Z.object.penumbra=this.penumbra;if(this.shadow!==void 0)Z.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Z.object.target=this.target.uuid;return Z}}class BZ extends t7{constructor(J,Z,Q){super(J,Q);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(N8.DEFAULT_UP),this.updateMatrix(),this.groundColor=new P0(Z)}copy(J,Z){return super.copy(J,Z),this.groundColor.copy(J.groundColor),this}}var cJ=new X8,W$=new w,Y$=new w;class _Z{constructor(J){this.camera=J,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.map=null,this.mapPass=null,this.matrix=new X8,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new c7,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new G8(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let Z=this.camera,Q=this.matrix;W$.setFromMatrixPosition(J.matrixWorld),Z.position.copy(W$),Y$.setFromMatrixPosition(J.target.matrixWorld),Z.lookAt(Y$),Z.updateMatrixWorld(),cJ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cJ),Q.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Q.multiply(cJ)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.intensity=J.intensity,this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.intensity!==1)J.intensity=this.intensity;if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}var K$=new X8,L9=new w,nJ=new w;class qW extends _Z{constructor(){super(new d8(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new o(4,2),this._viewportCount=6,this._viewports=[new G8(2,1,1,1),new G8(0,1,1,1),new G8(3,1,1,1),new G8(1,1,1,1),new G8(3,0,1,1),new G8(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(J,Z=0){let Q=this.camera,$=this.matrix,W=J.distance||Q.far;if(W!==Q.far)Q.far=W,Q.updateProjectionMatrix();L9.setFromMatrixPosition(J.matrixWorld),Q.position.copy(L9),nJ.copy(Q.position),nJ.add(this._cubeDirections[Z]),Q.up.copy(this._cubeUps[Z]),Q.lookAt(nJ),Q.updateMatrixWorld(),$.makeTranslation(-L9.x,-L9.y,-L9.z),K$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),this._frustum.setFromProjectionMatrix(K$)}}class b5 extends t7{constructor(J,Z,Q=0,$=2){super(J,Z);this.isPointLight=!0,this.type="PointLight",this.distance=Q,this.decay=$,this.shadow=new qW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,Z){return super.copy(J,Z),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class GW extends _Z{constructor(){super(new b9(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class LZ extends t7{constructor(J,Z){super(J,Z);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(N8.DEFAULT_UP),this.updateMatrix(),this.target=new N8,this.shadow=new GW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class c9{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=X$(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let Z=X$();J=(Z-this.oldTime)/1000,this.oldTime=Z,this.elapsedTime+=J}return J}}function X$(){return performance.now()}var CZ="\\[\\]\\.:\\/",hH=new RegExp("["+CZ+"]","g"),kZ="[^"+CZ+"]",bH="[^"+CZ.replace("\\.","")+"]",pH=/((?:WC+[\/:])*)/.source.replace("WC",kZ),gH=/(WCOD+)?/.source.replace("WCOD",bH),uH=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kZ),mH=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kZ),lH=new RegExp("^"+pH+gH+uH+mH+"$"),dH=["material","materials","bones","map"];class UW{constructor(J,Z,Q){let $=Q||q8.parseTrackName(Z);this._targetGroup=J,this._bindings=J.subscribe_(Z,$)}getValue(J,Z){this.bind();let Q=this._targetGroup.nCachedObjects_,$=this._bindings[Q];if($!==void 0)$.getValue(J,Z)}setValue(J,Z){let Q=this._bindings;for(let $=this._targetGroup.nCachedObjects_,W=Q.length;$!==W;++$)Q[$].setValue(J,Z)}bind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].bind()}unbind(){let J=this._bindings;for(let Z=this._targetGroup.nCachedObjects_,Q=J.length;Z!==Q;++Z)J[Z].unbind()}}class q8{constructor(J,Z,Q){this.path=Z,this.parsedPath=Q||q8.parseTrackName(Z),this.node=q8.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Z,Q){if(!(J&&J.isAnimationObjectGroup))return new q8(J,Z,Q);else return new q8.Composite(J,Z,Q)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(hH,"")}static parseTrackName(J){let Z=lH.exec(J);if(Z===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Q={nodeName:Z[2],objectName:Z[3],objectIndex:Z[4],propertyName:Z[5],propertyIndex:Z[6]},$=Q.nodeName&&Q.nodeName.lastIndexOf(".");if($!==void 0&&$!==-1){let W=Q.nodeName.substring($+1);if(dH.indexOf(W)!==-1)Q.nodeName=Q.nodeName.substring(0,$),Q.objectName=W}if(Q.propertyName===null||Q.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Q}static findNode(J,Z){if(Z===void 0||Z===""||Z==="."||Z===-1||Z===J.name||Z===J.uuid)return J;if(J.skeleton){let Q=J.skeleton.getBoneByName(Z);if(Q!==void 0)return Q}if(J.children){let Q=function(W){for(let Y=0;Y<W.length;Y++){let K=W[Y];if(K.name===Z||K.uuid===Z)return K;let X=Q(K.children);if(X)return X}return null},$=Q(J.children);if($)return $}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Z){J[Z]=this.targetObject[this.propertyName]}_getValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)J[Z++]=Q[$]}_getValue_arrayElement(J,Z){J[Z]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Z){this.resolvedProperty.toArray(J,Z)}_setValue_direct(J,Z){this.targetObject[this.propertyName]=J[Z]}_setValue_direct_setNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Z){this.targetObject[this.propertyName]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++]}_setValue_array_setNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Z){let Q=this.resolvedProperty;for(let $=0,W=Q.length;$!==W;++$)Q[$]=J[Z++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z]}_setValue_arrayElement_setNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty[this.propertyIndex]=J[Z],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Z){this.resolvedProperty.fromArray(J,Z)}_setValue_fromArray_setNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Z){this.resolvedProperty.fromArray(J,Z),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Z){this.bind(),this.getValue(J,Z)}_setValue_unbound(J,Z){this.bind(),this.setValue(J,Z)}bind(){let J=this.node,Z=this.parsedPath,Q=Z.objectName,$=Z.propertyName,W=Z.propertyIndex;if(!J)J=q8.findNode(this.rootNode,Z.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Q){let H=Z.objectIndex;switch(Q){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let q=0;q<J.length;q++)if(J[q].name===H){H=q;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Q]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Q]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let Y=J[$];if(Y===void 0){let H=Z.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+$+" but it wasn't found.",J);return}let K=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)K=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)K=this.Versioning.MatrixWorldNeedsUpdate;let X=this.BindingType.Direct;if(W!==void 0){if($==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}X=this.BindingType.ArrayElement,this.resolvedProperty=Y,this.propertyIndex=W}else if(Y.fromArray!==void 0&&Y.toArray!==void 0)X=this.BindingType.HasFromToArray,this.resolvedProperty=Y;else if(Array.isArray(Y))X=this.BindingType.EntireArray,this.resolvedProperty=Y;else this.propertyName=$;this.getValue=this.GetterByBindingType[X],this.setValue=this.SetterByBindingTypeAndVersioning[X][K]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}q8.Composite=UW;q8.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};q8.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};q8.prototype.GetterByBindingType=[q8.prototype._getValue_direct,q8.prototype._getValue_array,q8.prototype._getValue_arrayElement,q8.prototype._getValue_toArray];q8.prototype.SetterByBindingTypeAndVersioning=[[q8.prototype._setValue_direct,q8.prototype._setValue_direct_setNeedsUpdate,q8.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_array,q8.prototype._setValue_array_setNeedsUpdate,q8.prototype._setValue_array_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_arrayElement,q8.prototype._setValue_arrayElement_setNeedsUpdate,q8.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[q8.prototype._setValue_fromArray,q8.prototype._setValue_fromArray_setNeedsUpdate,q8.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bq=new Float32Array(1);if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="170";var e7={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Y5{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var cH=new b9(-1,1,1,-1,0,1);class VW extends U8{constructor(){super();this.setAttribute("position",new e0([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new e0([0,2,0,0,2,0],2))}}var nH=new VW;class B6{constructor(J){this._mesh=new H0(nH,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,cH)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class n9 extends Y5{constructor(J,Z){super();if(this.textureID=Z!==void 0?Z:"tDiffuse",J instanceof _8)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=Q6.clone(J.uniforms),this.material=new _8({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new B6(this.material)}render(J,Z,Q){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Q.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class JJ extends Y5{constructor(J,Z){super();this.scene=J,this.camera=Z,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,Z,Q){let $=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let Y,K;if(this.inverse)Y=0,K=1;else Y=1,K=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp($.REPLACE,$.REPLACE,$.REPLACE),W.buffers.stencil.setFunc($.ALWAYS,Y,4294967295),W.buffers.stencil.setClear(K),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Q),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget(Z),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc($.EQUAL,1,4294967295),W.buffers.stencil.setOp($.KEEP,$.KEEP,$.KEEP),W.buffers.stencil.setLocked(!0)}}class PZ extends Y5{constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class AZ{constructor(J,Z){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),Z===void 0){let Q=J.getSize(new o);this._width=Q.width,this._height=Q.height,Z=new b8(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:e5}),Z.texture.name="EffectComposer.rt1"}else this._width=Z.width,this._height=Z.height;this.renderTarget1=Z,this.renderTarget2=Z.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new n9(e7),this.copyPass.material.blending=q$,this.clock=new c9}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,Z){this.passes.splice(Z,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let Z=this.passes.indexOf(J);if(Z!==-1)this.passes.splice(Z,1)}isLastEnabledPass(J){for(let Z=J+1;Z<this.passes.length;Z++)if(this.passes[Z].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let Z=this.renderer.getRenderTarget(),Q=!1;for(let $=0,W=this.passes.length;$<W;$++){let Y=this.passes[$];if(Y.enabled===!1)continue;if(Y.renderToScreen=this.renderToScreen&&this.isLastEnabledPass($),Y.render(this.renderer,this.writeBuffer,this.readBuffer,J,Q),Y.needsSwap){if(Q){let K=this.renderer.getContext(),X=this.renderer.state.buffers.stencil;X.setFunc(K.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),X.setFunc(K.EQUAL,1,4294967295)}this.swapBuffers()}if(JJ!==void 0){if(Y instanceof JJ)Q=!0;else if(Y instanceof PZ)Q=!1}}this.renderer.setRenderTarget(Z)}reset(J){if(J===void 0){let Z=this.renderer.getSize(new o);this._pixelRatio=this.renderer.getPixelRatio(),this._width=Z.width,this._height=Z.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,Z){this._width=J,this._height=Z;let Q=this._width*this._pixelRatio,$=this._height*this._pixelRatio;this.renderTarget1.setSize(Q,$),this.renderTarget2.setSize(Q,$);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Q,$)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wZ extends Y5{constructor(J,Z,Q=null,$=null,W=null){super();this.scene=J,this.camera=Z,this.overrideMaterial=Q,this.clearColor=$,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new P0}render(J,Z,Q){let $=J.autoClear;J.autoClear=!1;let W,Y;if(this.overrideMaterial!==null)Y=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor,J.getClearAlpha());if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Q),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=Y;J.autoClear=$}}var FW={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P0(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _6 extends Y5{constructor(J,Z,Q,$){super();this.strength=Z!==void 0?Z:1,this.radius=Q,this.threshold=$,this.resolution=J!==void 0?new o(J.x,J.y):new o(256,256),this.clearColor=new P0(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);this.renderTargetBright=new b8(W,Y,{type:e5}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let G=0;G<this.nMips;G++){let V=new b8(W,Y,{type:e5});V.texture.name="UnrealBloomPass.h"+G,V.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(V);let U=new b8(W,Y,{type:e5});U.texture.name="UnrealBloomPass.v"+G,U.texture.generateMipmaps=!1,this.renderTargetsVertical.push(U),W=Math.round(W/2),Y=Math.round(Y/2)}let K=FW;this.highPassUniforms=Q6.clone(K.uniforms),this.highPassUniforms.luminosityThreshold.value=$,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new _8({uniforms:this.highPassUniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader}),this.separableBlurMaterials=[];let X=[3,5,7,9,11];W=Math.round(this.resolution.x/2),Y=Math.round(this.resolution.y/2);for(let G=0;G<this.nMips;G++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(X[G])),this.separableBlurMaterials[G].uniforms.invSize.value=new o(1/W,1/Y),W=Math.round(W/2),Y=Math.round(Y/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=Z,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let q=e7;this.copyUniforms=Q6.clone(q.uniforms),this.blendMaterial=new _8({uniforms:this.copyUniforms,vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,blending:y5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new P0,this.oldClearAlpha=1,this.basic=new r8,this.fsQuad=new B6(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,Z){let Q=Math.round(J/2),$=Math.round(Z/2);this.renderTargetBright.setSize(Q,$);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Q,$),this.renderTargetsVertical[W].setSize(Q,$),this.separableBlurMaterials[W].uniforms.invSize.value=new o(1/Q,1/$),Q=Math.round(Q/2),$=Math.round($/2)}render(J,Z,Q,$,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let Y=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Q.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Q.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let K=this.renderTargetBright;for(let X=0;X<this.nMips;X++)this.fsQuad.material=this.separableBlurMaterials[X],this.separableBlurMaterials[X].uniforms.colorTexture.value=K.texture,this.separableBlurMaterials[X].uniforms.direction.value=_6.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[X]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[X].uniforms.colorTexture.value=this.renderTargetsHorizontal[X].texture,this.separableBlurMaterials[X].uniforms.direction.value=_6.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[X]),J.clear(),this.fsQuad.render(J),K=this.renderTargetsVertical[X];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Q),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=Y}getSeperableBlurMaterial(J){let Z=[];for(let Q=0;Q<J;Q++)Z.push(0.39894*Math.exp(-0.5*Q*Q/(J*J))/J);return new _8({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new o(0.5,0.5)},direction:{value:new o(0.5,0.5)},gaussianCoefficients:{value:Z}},vertexShader:`varying vec2 vUv;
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
				}`})}}_6.BlurDirectionX=new o(1,0);_6.BlurDirectionY=new o(0,1);var EW={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class IZ extends Y5{constructor(){super();let J=EW;this.uniforms=Q6.clone(J.uniforms),this.material=new MZ({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new B6(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,Z,Q){if(this.uniforms.tDiffuse.value=Q.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},J8.getTransfer(this._outputColorSpace)===R$)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===G$)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===U$)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===V$)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===m7)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===F$)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===E$)this.material.defines.NEUTRAL_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget(Z),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class TZ extends p9{constructor(){super();let J=new p8;J.deleteAttribute("uv");let Z=new r0({side:u7}),Q=new r0,$=new b5(16777215,900,28,2);$.position.set(0.418,16.199,0.3),this.add($);let W=new H0(J,Z);W.position.set(-0.757,13.219,0.717),W.scale.set(31.713,28.305,28.591),this.add(W);let Y=new H0(J,Q);Y.position.set(-10.906,2.009,1.846),Y.rotation.set(0,-0.195,0),Y.scale.set(2.328,7.905,4.651),this.add(Y);let K=new H0(J,Q);K.position.set(-5.607,-0.754,-0.758),K.rotation.set(0,0.994,0),K.scale.set(1.97,1.534,3.955),this.add(K);let X=new H0(J,Q);X.position.set(6.167,0.857,7.803),X.rotation.set(0,0.561,0),X.scale.set(3.927,6.285,3.687),this.add(X);let H=new H0(J,Q);H.position.set(-2.017,0.018,6.124),H.rotation.set(0,0.333,0),H.scale.set(2.002,4.566,2.064),this.add(H);let q=new H0(J,Q);q.position.set(2.291,-0.756,-2.621),q.rotation.set(0,-0.286,0),q.scale.set(1.546,1.552,1.496),this.add(q);let G=new H0(J,Q);G.position.set(-2.193,-0.369,-5.547),G.rotation.set(0,0.516,0),G.scale.set(3.875,3.487,2.986),this.add(G);let V=new H0(J,$9(50));V.position.set(-16.116,14.37,8.208),V.scale.set(0.1,2.428,2.739),this.add(V);let U=new H0(J,$9(50));U.position.set(-16.109,18.021,-8.207),U.scale.set(0.1,2.425,2.751),this.add(U);let F=new H0(J,$9(17));F.position.set(14.904,12.198,-1.832),F.scale.set(0.15,4.265,6.331),this.add(F);let N=new H0(J,$9(43));N.position.set(-0.462,8.89,14.52),N.scale.set(4.38,5.441,0.088),this.add(N);let R=new H0(J,$9(20));R.position.set(3.235,11.486,-12.541),R.scale.set(2.5,2,0.1),this.add(R);let D=new H0(J,$9(100));D.position.set(0,20,0),D.scale.set(1,0.1,1),this.add(D)}dispose(){let J=new Set;this.traverse((Z)=>{if(Z.isMesh)J.add(Z.geometry),J.add(Z.material)});for(let Z of J)Z.dispose()}}function $9(J){let Z=new r8;return Z.color.setScalar(J),Z}function SZ(J,Z=!1){let Q=J[0].index!==null,$=new Set(Object.keys(J[0].attributes)),W=new Set(Object.keys(J[0].morphAttributes)),Y={},K={},X=J[0].morphTargetsRelative,H=new U8,q=0;for(let G=0;G<J.length;++G){let V=J[G],U=0;if(Q!==(V.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let F in V.attributes){if(!$.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+'. All geometries must have compatible attributes; make sure "'+F+'" attribute exists among all geometries, or in none of them.'),null;if(Y[F]===void 0)Y[F]=[];Y[F].push(V.attributes[F]),U++}if(U!==$.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". Make sure all geometries have the same number of attributes."),null;if(X!==V.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let F in V.morphAttributes){if(!W.has(F))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+".  .morphAttributes must be consistent throughout all geometries."),null;if(K[F]===void 0)K[F]=[];K[F].push(V.morphAttributes[F])}if(Z){let F;if(Q)F=V.index.count;else if(V.attributes.position!==void 0)F=V.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+G+". The geometry must have either an index or a position attribute"),null;H.addGroup(q,F,G),q+=F}}if(Q){let G=0,V=[];for(let U=0;U<J.length;++U){let F=J[U].index;for(let N=0;N<F.count;++N)V.push(F.getX(N)+G);G+=J[U].attributes.position.count}H.setIndex(V)}for(let G in Y){let V=DW(Y[G]);if(!V)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" attribute."),null;H.setAttribute(G,V)}for(let G in K){let V=K[G][0].length;if(V===0)break;H.morphAttributes=H.morphAttributes||{},H.morphAttributes[G]=[];for(let U=0;U<V;++U){let F=[];for(let R=0;R<K[G].length;++R)F.push(K[G][R][U]);let N=DW(F);if(!N)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+G+" morphAttribute."),null;H.morphAttributes[G].push(N)}}return H}function DW(J){let Z,Q,$,W=-1,Y=0;for(let q=0;q<J.length;++q){let G=J[q];if(Z===void 0)Z=G.array.constructor;if(Z!==G.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(Q===void 0)Q=G.itemSize;if(Q!==G.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if($===void 0)$=G.normalized;if($!==G.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(W===-1)W=G.gpuType;if(W!==G.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;Y+=G.count*Q}let K=new Z(Y),X=new O8(K,Q,$),H=0;for(let q=0;q<J.length;++q){let G=J[q];if(G.isInterleavedBufferAttribute){let V=H/Q;for(let U=0,F=G.count;U<F;U++)for(let N=0;N<Q;N++){let R=G.getComponent(U,N);X.setComponent(U+V,N,R)}}else K.set(G.array,H);H+=G.count*Q}if(W!==void 0)X.gpuType=W;return X}var sH=(J,Z,Q)=>{let $=Math.min(1,Math.max(0,(Q-J)/(Z-J)));return $*$*(3-2*$)};function p5(J,Z){let Q=Math.hypot(J,Z),$=sH(48,95,Q);if($===0)return 0;return(Math.sin(J*0.035)*Math.cos(Z*0.03)*4+Math.sin(J*0.012+1.3)*Math.sin(Z*0.017+0.4)*8+Math.sin((J+Z)*0.08)*0.7+6)*$}function g5(J){let Z=J>>>0;return()=>{Z=Z+1831565813>>>0;let Q=Z;return Q=Math.imul(Q^Q>>>15,Q|1),Q^=Q+Math.imul(Q^Q>>>7,Q|61),((Q^Q>>>14)>>>0)/4294967296}}function E5(J,Z,Q,{repeat:$,srgb:W=!0}={}){let Y=document.createElement("canvas");Y.width=J,Y.height=Z,Q(Y.getContext("2d"),J,Z);let K=new VZ(Y);if(W)K.colorSpace=N$;if(K.anisotropy=8,$)K.wrapS=K.wrapT=D$,K.repeat.set($,$);return K}var vZ="'Jua', 'Gowun Dodum', sans-serif";function s9(J,{color:Z="#fff",bg:Q="rgba(10,14,40,0.78)",accent:$="#ffd36b",scale:W=1}={}){let K=document.createElement("canvas").getContext("2d");K.font=`64px ${vZ}`;let H=Math.ceil(K.measureText(J).width)+72,q=112,G=E5(H,q,(N)=>{N.fillStyle=Q,N.strokeStyle=$,N.lineWidth=5,N.beginPath(),N.roundRect(4,4,H-8,q-8,(q-8)/2),N.fill(),N.stroke(),N.font=`64px ${vZ}`,N.fillStyle=Z,N.textAlign="center",N.textBaseline="middle",N.fillText(J,H/2,q/2+4)}),V=new z6({map:G,color:new P0(0.78,0.78,0.78),transparent:!0,depthWrite:!1,toneMapped:!1}),U=new t6(V),F=0.0078*W;return U.scale.set(H*F,q*F,1),U.renderOrder=10,U}function NW(J,Z="#5b3a22",Q="#ffe7b0"){return E5(512,128,($,W,Y)=>{let K=$.createLinearGradient(0,0,0,Y);K.addColorStop(0,Z),K.addColorStop(1,QJ(Z,-0.35)),$.fillStyle=K,$.fillRect(0,0,W,Y),$.strokeStyle="rgba(0,0,0,0.25)";for(let X=0;X<6;X++)$.beginPath(),$.moveTo(0,20+X*18),$.bezierCurveTo(W*0.3,14+X*18,W*0.6,28+X*18,W,18+X*18),$.stroke();$.strokeStyle="#e8c27a",$.lineWidth=6,$.strokeRect(6,6,W-12,Y-12),$.font=`58px ${vZ}`,$.textAlign="center",$.textBaseline="middle",$.fillStyle=Q,$.shadowColor="rgba(255,200,100,0.8)",$.shadowBlur=14,$.fillText(J,W/2,Y/2+4,W-40)})}function QJ(J,Z){let Q=new P0(J);return Q.offsetHSL(0,0,Z*0.5),"#"+Q.getHexString()}var ZJ;function L6(){if(ZJ)return ZJ;return ZJ=E5(64,64,(J)=>{let Z=J.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(0.35,"rgba(255,255,255,0.8)"),Z.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=Z,J.fillRect(0,0,64,64)},{srgb:!1}),ZJ}var j8=Math.PI*2,o9=Math.PI/180,Y6=(J,Z)=>new w(Math.cos(J*o9)*Z,0,Math.sin(J*o9)*Z),fZ=(J,Z,Q)=>{let $=Math.sin(J*12.9898+Z*78.233+Q*37.719)*43758.5453;return $-Math.floor($)},jZ=new Map;function G0(J,Z={}){let Q=J+JSON.stringify(Z,($,W)=>W&&W.isTexture?W.uuid:W);if(!jZ.has(Q))jZ.set(Q,new r0({color:J,roughness:0.85,...Z}));return jZ.get(Q)}var V8={};function iH(){V8.plank=E5(256,256,(J,Z,Q)=>{J.fillStyle="#e8e2d8",J.fillRect(0,0,Z,Q);let $=g5(3);for(let W=0;W<8;W++){let Y=200+Math.floor($()*40);J.fillStyle=`rgb(${Y},${Y-6},${Y-14})`,J.fillRect(W*32+1,0,30,Q),J.strokeStyle="rgba(80,50,30,0.18)";for(let K=0;K<4;K++){J.beginPath();let X=W*32+5+$()*22;J.moveTo(X,0),J.bezierCurveTo(X+4,Q*0.3,X-4,Q*0.6,X+2,Q),J.stroke()}J.fillStyle="rgba(40,25,10,0.55)",J.fillRect(W*32,0,2,Q)}}),V8.brick=E5(256,256,(J,Z,Q)=>{J.fillStyle="#d8d0c8",J.fillRect(0,0,Z,Q);let $=g5(11);for(let W=0;W<8;W++)for(let Y=-1;Y<5;Y++){let K=Y*64+W%2*32,X=150+Math.floor($()*70);J.fillStyle=`rgb(${X},${X-8},${X-12})`,J.beginPath(),J.roundRect(K+3,W*32+3,58,26,6),J.fill()}}),V8.cobble=E5(512,512,(J,Z,Q)=>{J.fillStyle="#3d4152",J.fillRect(0,0,Z,Q);let $=g5(5);for(let W=0;W<12;W++){let Y=-$()*30;while(Y<Z){let K=30+$()*26,X=105+Math.floor($()*50);J.fillStyle=`rgb(${X-10},${X-4},${X+12})`,J.beginPath(),J.roundRect(Y+3,W*42.6+3,K-6,36,12),J.fill(),Y+=K}}for(let W=0;W<160;W++){let Y=$()*Z,K=$()*Q,X=10+$()*46,H=J.createRadialGradient(Y,K,0,Y,K,X);H.addColorStop(0,`rgba(235,242,255,${0.55+$()*0.4})`),H.addColorStop(1,"rgba(235,242,255,0)"),J.fillStyle=H,J.fillRect(Y-X,K-X,X*2,X*2)}},{repeat:9}),V8.snowBump=E5(256,256,(J,Z,Q)=>{let $=J.createImageData(Z,Q),W=g5(9),Y=[];for(let X=0;X<289;X++)Y.push(W());let K=(X,H)=>Y[H%16*17+X%16];for(let X=0;X<Q;X++)for(let H=0;H<Z;H++){let q=H/Z*16,G=X/Q*16,V=Math.floor(q),U=Math.floor(G),F=q-V,N=G-U,R=F*F*(3-2*F),D=N*N*(3-2*N),E=(K(V,U)*(1-R)+K(V+1,U)*R)*(1-D)+(K(V,U+1)*(1-R)+K(V+1,U+1)*R)*D,M=Math.floor((E*0.8+W()*0.2)*255),O=(X*Z+H)*4;$.data[O]=$.data[O+1]=$.data[O+2]=M,$.data[O+3]=255}J.putImageData($,0,0)},{repeat:70,srgb:!1})}class a9{constructor(J=0.09){this.size=J,this.pos=[],this.base=[],this.phase=[],this.tmp=new P0}add(J,Z){this.pos.push(J.clone()),this.base.push(new P0(Z)),this.phase.push(Math.random()*j8)}build(J,Z=5){if(!this.pos.length)return null;let Q=new $8(this.size,10,8),$=new e6(Q,new r8({color:16777215}),this.pos.length),W=new N8;return this.pos.forEach((Y,K)=>{W.position.copy(Y),W.updateMatrix(),$.setMatrixAt(K,W.matrix),$.setColorAt(K,this.base[K].clone().multiplyScalar(Z))}),$.instanceMatrix.needsUpdate=!0,$.computeBoundingSphere(),this.mesh=$,this.intensity=Z,J.add($),$}update(J){if(!this.mesh)return;for(let Z=0;Z<this.pos.length;Z++)J(Z,this.tmp,this.base[Z],this.phase[Z]),this.tmp.multiplyScalar(this.intensity),this.mesh.setColorAt(Z,this.tmp);this.mesh.instanceColor.needsUpdate=!0}}var K6=["#ffc46b","#ff5a4f","#ffd36b","#5bd38a","#6fa8ff","#ff9bd2"];function T0(J,Z,Q,$,W=0,Y=0,K=0,X){let H=new H0(new p8(J,Z,Q),$);return H.position.set(W,Y,K),X?.add(H),H}function Q8(J,Z,Q,$,W,Y=0,K=0,X=0,H){let q=new H0(new k8(J,Z,Q,$),W);return q.position.set(Y,K,X),H?.add(q),q}function I8(J,Z,Q=0,$=0,W=0,Y,K=16){let X=new H0(new $8(J,K,Math.max(8,K*0.75)),Z);return X.position.set(Q,$,W),Y?.add(X),X}function oH(){let J={uTime:{value:0}},Z=new _8({uniforms:J,side:u7,depthWrite:!1,fog:!1,vertexShader:`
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
      }`}),Q=new H0(new $8(900,48,24),Z);return Q.frustumCulled=!1,Q.renderOrder=-10,{mesh:Q,uniforms:J}}function aH(J){let Z=new h5(700,700,220,220);Z.rotateX(-Math.PI/2);let Q=Z.attributes.position;for(let Y=0;Y<Q.count;Y++)Q.setY(Y,p5(Q.getX(Y),Q.getZ(Y)));Z.computeVertexNormals();let $=new r0({color:"#dfe7f6",roughness:0.92,bumpMap:V8.snowBump,bumpScale:1.2});$.onBeforeCompile=(Y)=>{Y.uniforms.uTime=J,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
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
        }`)};let W=new H0(Z,$);return W.receiveShadow=!0,W}function rH(){let J=E5(256,256,($)=>{let W=$.createRadialGradient(128,128,0,128,128,128);W.addColorStop(0,"#fff"),W.addColorStop(0.82,"#fff"),W.addColorStop(1,"#000"),$.fillStyle=W,$.fillRect(0,0,256,256)},{srgb:!1}),Z=new r0({map:V8.cobble,alphaMap:J,transparent:!0,roughness:0.75,metalness:0.05,polygonOffset:!0,polygonOffsetFactor:-2}),Q=new H0(new W6(31,96),Z);return Q.rotation.x=-Math.PI/2,Q.position.y=0.02,Q.receiveShadow=!0,Q}function $J(J,Z,Q,$,W=0.28){let Y=new w8(J,Z,30,4),K=Y.attributes.position;for(let F=0;F<K.count;F++){let N=K.getX(F),R=K.getY(F),D=K.getZ(F);if(Math.hypot(N,D)<0.0001)continue;let E=fZ(Math.round(N*100)/100+Q,Math.round(R*100)/100,Math.round(D*100)/100),M=1+(E-0.5)*0.2;if(R<-Z/2+0.001)M+=0.1,R-=E*Z*0.16;K.setXYZ(F,N*M,R,D*M)}let X=Y.toNonIndexed(),H=X.attributes.position.count,q=new Float32Array(H*3),G=["#123f24","#18532f","#1f663a","#2a7444"].map((F)=>new P0(F)),V=new P0("#e4ecf8"),U=X.attributes.position;for(let F=0;F<H/3;F++){let R=((U.getY(F*3)+U.getY(F*3+1)+U.getY(F*3+2))/3+Z/2)/Z,D=$()<W*(0.5+R)?V:G[Math.floor($()*G.length)];for(let E=0;E<3;E++)q.set([D.r,D.g,D.b],(F*3+E)*3)}return X.setAttribute("color",new O8(q,3)),X.computeVertexNormals(),X}function tH(J,Z){let Q=J.index?J.toNonIndexed():J,$=new P0(Z),W=new Float32Array(Q.attributes.position.count*3);for(let Y=0;Y<W.length;Y+=3)W.set([$.r,$.g,$.b],Y);return Q.setAttribute("color",new O8(W,3)),Q}function eH(J){let Z=new b0,Q=g5(7),$=new r0({vertexColors:!0,flatShading:!0,roughness:0.8});Q8(0.7,1,3,14,G0("#4a2f1d",{map:V8.plank}),0,1.5,0,Z),Q8(2.2,2.5,1.2,24,G0("#8a1c24",{roughness:0.5}),0,0.6,0,Z);let W=new H0(new L8(2.25,0.12,8,40),G0("#e8b64a",{metalness:0.9,roughness:0.3}));W.rotation.x=Math.PI/2,W.position.y=1.2,Z.add(W);let Y=[];for(let O=0;O<7;O++){let L=6.6-O*0.84,A=4.4-O*0.24,k=2.2+O*2.25,B=new H0($J(L,A,O*3.1,Q),$);B.position.y=k+A/2,Z.add(B),Y.push({R:L,H:A,yb:k})}let K=Y[6].yb+Y[6].H,X=new $8(0.3,20,14),H=new r0({metalness:0.85,roughness:0.16}),q=["#c8102e","#e8b64a","#d9dde8","#2559c9","#b3166b","#c8102e"],G=new e6(X,H,150),V=new N8;for(let O=0;O<G.count;O++){let L=Y[Math.floor(Q()*Y.length)],A=0.06+Q()*0.6,k=Q()*j8,B=L.R*(1-A)*1.05+0.12;V.position.set(Math.cos(k)*B,L.yb+A*L.H-0.15,Math.sin(k)*B),V.scale.setScalar(0.75+Q()*0.6),V.updateMatrix(),G.setMatrixAt(O,V.matrix),G.setColorAt(O,new P0(q[O%q.length]))}G.castShadow=!0,Z.add(G);let U=360;for(let O=0;O<U;O++){let L=O/U,A=2.6+L*(K-3.2),k=Y.reduce((_,v)=>A>=v.yb?v:_,Y[0]),B=Math.min(0.95,(A-k.yb)/k.H),S=k.R*(1-B)*1.06+0.2,z=L*j8*8.5;J.add(new w(Math.cos(z)*S,A,Math.sin(z)*S),K6[O%K6.length])}let F=new u9;for(let O=0;O<10;O++){let L=O%2?0.55:1.35,A=O/10*j8+Math.PI/2;O?F.lineTo(Math.cos(A)*L,Math.sin(A)*L):F.moveTo(Math.cos(A)*L,Math.sin(A)*L)}let N=new m9(F,{depth:0.3,bevelEnabled:!0,bevelThickness:0.12,bevelSize:0.08,bevelSegments:2});N.center();let R=new H0(N,new r0({color:"#ffd36b",emissive:"#ffb21e",emissiveIntensity:2.2,metalness:0.4,roughness:0.3}));R.position.y=K+0.9,R.userData.dynamic=!0,Z.add(R);let D=new t6(new z6({map:L6(),color:new P0(0.9,0.65,0.3),blending:y5,depthWrite:!1,transparent:!0}));D.scale.setScalar(4.5),D.position.y=K+0.9,Z.add(D);let E=["#c8102e","#2d7d46","#2559c9","#e8b64a","#f2f2f2","#9b2fae"];for(let O=0;O<14;O++){let L=O/14*j8+Q()*0.3,A=3+Q()*1.6,k=0.55+Q()*0.55,B=new b0,S=E[O%E.length];T0(k,k*0.85,k,G0(S,{roughness:0.55}),0,k*0.425,0,B);let z=G0(S==="#e8b64a"?"#c8102e":"#ffd36b",{metalness:0.5,roughness:0.35});T0(k+0.02,k*0.86,0.1,z,0,k*0.425,0,B),T0(0.1,k*0.86,k+0.02,z,0,k*0.425,0,B);let _=new H0(new L8(0.13,0.05,6,12),z);if(_.position.y=k*0.85+0.08,B.add(_),B.position.set(Math.cos(L)*A,1.2,Math.sin(L)*A),A>4)B.position.y=0;B.rotation.y=Q()*j8,Z.add(B)}let M=new b5("#ffb867",90,34,2);return M.position.set(0,7,0),Z.add(M),{group:Z,star:R,top:K}}function yZ({len:J,half:Z,pitch:Q,eaveY:$,roofMat:W,gableMat:Y,wallHalf:K,wallLen:X}){let H=new b0,q=Math.tan(Q),G=Z/Math.cos(Q),V=$;$=K?V-(Z-K)*q:V;let U=G0("#eef3fb",{roughness:1});for(let F of[1,-1]){let N=new b0;N.position.set(0,$+Z/2*q,F*Z/2),N.rotation.x=F*Q,T0(J,0.14,G+0.05,W,0,0,0,N),T0(J+0.06,0.2,G+0.1,U,0,0.16,0,N);let R=new H0(new k8(0.14,0.14,J+0.06,10),U);R.rotation.z=Math.PI/2,R.position.set(0,0.1,F*G/2),N.add(R),H.add(N)}if(Y){let F=new u9;F.moveTo(-K,0),F.lineTo(K,0),F.lineTo(0,K*q),F.closePath();let N=new m9(F,{depth:0.14,bevelEnabled:!1});for(let R of[1,-1]){let D=new H0(N,Y);D.rotation.y=Math.PI/2,D.position.set(R>0?X/2-0.14:-X/2,V,0),H.add(D)}}return{group:H,ridgeY:$+Z*q,eave:$}}var Jq=[["눈꽃 베이커리","#b8432f"],["루돌프 핫초코","#7a3b26"],["별빛 오너먼트","#2b4a8b"],["털실 뜨개 공방","#7d2f6b"],["캔디케인 상점","#c42036"],["호두까기 장난감","#2f6b4a"],["은방울 종 가게","#8a6a1f"],["촛불 공방","#a0522d"],["진저 쿠키","#9c5a2c"],["겨울 모자점","#3b5f8a"],["리본 포장소","#b3245a"],["군밤 군고구마","#6b4423"]];function Zq(J){return E5(512,96,(Z,Q,$)=>{let Y=Q/10;for(let K=0;K<10;K++)Z.fillStyle=K%2?"#f6efe2":J,Z.fillRect(K*Y,0,Y,$*0.6),Z.beginPath(),Z.arc(K*Y+Y/2,$*0.6,Y/2,0,Math.PI),Z.fill()})}function Qq(J,Z,Q){let $=new b0,W=4.6,Y=3,K=2.8,X=G0("#6b4428",{map:V8.plank}),H=G0(QJ(Z,0.05),{map:V8.plank}),q=G0("#3b2616",{map:V8.plank});T0(4.6,0.2,3,q,0,0.1,0,$),T0(4.6,2.8,0.15,H,0,1.4,-1.425,$);for(let k of[1,-1])T0(0.15,2.8,3,H,k*2.2249999999999996,1.4,0,$);T0(4.3,1.05,0.7,X,0,0.525,1.15,$),T0(4.5,0.08,0.86,q,0,1.09,1.15,$);for(let k of[1.5,2.1])T0(3.9999999999999996,0.06,0.35,q,0,k,-1.2,$);let G=["#c8102e","#ffd36b","#2d7d46","#f2f2f2","#2559c9","#e86a92","#8b5a2b"];for(let k=0;k<18;k++){let B=G0(G[Math.floor(Q()*G.length)],{roughness:0.5,metalness:Q()<0.3?0.6:0}),S=k>=7,z=-1.6999999999999997+Q()*3.3999999999999995,_=S?k%2?1.53:2.13:1.13,v=S?-1.2:1.15+(Q()-0.5)*0.4,x=Q(),h=0.12+Q()*0.12;if(x<0.4)T0(h*1.4,h*1.4,h*1.4,B,z,_+h*0.7,v,$);else if(x<0.75)I8(h,B,z,_+h,v,$,12);else Q8(h*0.7,h*0.7,h*2,10,B,z,_+h,v,$)}let V=new H0(new h5(4.1,1.4),G0("#ffb26b",{emissive:"#ff9a3c",emissiveIntensity:0.9}));V.position.set(0,1.8,-1.34),$.add(V),I8(0.14,G0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0,2.55,0.2,$,10);let U=1.95,F=28*o9,N=yZ({len:5.3,half:U,pitch:F,eaveY:2.8,roofMat:G0(QJ(Z,-0.25),{map:V8.plank}),gableMat:H,wallHalf:1.5,wallLen:4.6});$.add(N.group);let R=new H0(new h5(5.199999999999999,0.55),new r0({map:Zq(Z),alphaTest:0.5,side:W5,roughness:0.8})),D=N.eave;R.position.set(0,D-0.3,U-0.02),$.add(R);let E=Array(6).fill(q),M=NW(J);E[4]=new r0({map:M,emissive:"#ffffff",emissiveMap:M,emissiveIntensity:0.35,roughness:0.7});let O=new H0(new p8(3.1,0.75,0.1),E);O.position.set(0,N.ridgeY+0.45,0.15),$.add(O);for(let k of[1,-1])T0(0.08,0.5,0.08,q,k*1.2,N.ridgeY+0.05,0.15,$);let L=[],A=[];for(let k=0;k<=14;k++){let B=k/14,S=-2.5999999999999996+B*5.199999999999999;L.push({p:new w(S,D-0.08-Math.sin(B*Math.PI*3)**2*0.14,U+0.06),c:K6[k%3===0?0:k%K6.length]})}for(let k=0;k<22;k++){let B=-2.5999999999999996+Q()*5.199999999999999;A.push({p:new w(B,D+0.02,-U-0.05),s:0.15+Q()*0.4})}return{group:$,bulbs:L,icicles:A,lamp:new w(0,2.3,0.6)}}var OW=["#b8574a","#d7c19c","#6f86b0","#4f7d63","#c99a3e","#8d5a7a","#a8b8c8","#c4744c"];function i9(J,Z,Q,$,W,Y,K=0){let X=new b0,H=new H0(new h5(J,Z),G0("#ffcf8a",{emissive:"#ffb04a",emissiveIntensity:2.4,roughness:0.4}));X.add(H);let q=G0("#f1ead9",{roughness:0.7});T0(J+0.16,0.08,0.1,q,0,Z/2+0.04,0.02,X),T0(J+0.3,0.1,0.22,G0("#eef3fb",{roughness:1}),0,-Z/2-0.02,0.07,X),T0(0.08,Z,0.1,q,-J/2-0.04,0,0.02,X),T0(0.08,Z,0.1,q,J/2+0.04,0,0.02,X),T0(0.05,Z,0.06,q,0,0,0.02,X),T0(J,0.05,0.06,q,0,0,0.02,X),X.position.set($,W,Y),X.rotation.y=K,Q.add(X)}function $q(J,Z){let Q=new b0,$=4.2+J()*2.4,W=4.2+J()*2,Y=3.4+J()*1.8,K=OW[Z%OW.length],X=G0(K,{map:V8.plank});if(T0($,Y,W,X,0,Y/2,0,Q),T0($+0.3,0.5,W+0.3,G0("#5d5f6e",{map:V8.brick}),0,0.25,0,Q),J()<0.5){let B=G0("#3b2616");T0($+0.04,0.16,0.06,B,0,Y*0.55,W/2+0.03,Q);for(let S of[1,-1])T0(0.16,Y,0.06,B,S*($/2-0.08),Y/2,W/2+0.03,Q)}let H=["#7a2a2a","#3b4a5e","#5b3b2b","#2f4a3a"][Math.floor(J()*4)],q=(34+J()*10)*o9,G=$/2+0.4,V=yZ({len:W+0.6,half:G,pitch:q,eaveY:Y,roofMat:G0(H,{map:V8.plank,roughness:0.7}),gableMat:X,wallHalf:$/2,wallLen:W});V.group.rotation.y=Math.PI/2,Q.add(V.group);let U=["#7a1e24","#2a4f3a","#2b3d66","#5b3418"][Math.floor(J()*4)];T0(1,1.9,0.12,G0(U,{map:V8.plank,roughness:0.6}),0,1.45,W/2+0.04,Q),I8(0.06,G0("#e8b64a",{metalness:1,roughness:0.3}),0.35,1.4,W/2+0.13,Q,8);let F=new H0(new L8(0.28,0.09,8,20),G0("#1d5e33",{roughness:0.9}));F.position.set(0,2.05,W/2+0.14),Q.add(F),T0(0.16,0.12,0.06,G0("#c8102e"),0,1.8,W/2+0.2,Q),I8(0.11,G0("#fff0c0",{emissive:"#ffc670",emissiveIntensity:6}),0,2.55,W/2+0.3,Q,10);let N=Math.min(Y-1,2);if($>4.6)i9(0.85,1,Q,-$/2+0.95,N,W/2+0.01),i9(0.85,1,Q,$/2-0.95,N,W/2+0.01);else i9(0.7,0.9,Q,-$/2+0.75,N,W/2+0.01);if(Y>4.2)i9(0.7,0.8,Q,0,Y+0.5,W/2+0.01);for(let B of[1,-1])i9(0.8,1,Q,B*($/2+0.01),N,0,B*Math.PI/2);let R=(J()-0.5)*$*0.4,D=-W/4,E=V.ridgeY+0.6;T0(0.6,E-Y+0.5,0.6,G0("#7a4a3a",{map:V8.brick}),R,Y-0.5+(E-Y+0.5)/2,D,Q),T0(0.72,0.18,0.72,G0("#eef3fb",{roughness:1}),R,E+0.1,D,Q);let M=[],O=[],L=W/2+0.3+0.02,A=V.ridgeY,k=J()<0.5;for(let B=0;B<=20;B++){let S=B/20,z=-G+S*G*2,_=V.eave+(G-Math.abs(z))*Math.tan(q)+0.22;M.push({p:new w(z,_,L),c:k?"#ffc46b":K6[B%K6.length]})}for(let B of[1,-1])for(let S=0;S<16;S++)O.push({p:new w(B*(G+0.02),V.eave-0.02,-W/2-0.3+J()*(W+0.6)),s:0.15+J()*0.5});return{group:Q,bulbs:M,icicles:O,w:$,d:W,ridge:A}}function Wq(){let J=new b0,Z=G0("#1e2230",{metalness:0.6,roughness:0.45});Q8(0.28,0.34,0.4,12,Z,0,0.2,0,J),Q8(0.07,0.11,3.6,10,Z,0,2,0,J),T0(0.42,0.06,0.42,Z,0,3.8,0,J),T0(0.36,0.55,0.36,G0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:4,roughness:0.3}),0,4.1,0,J);for(let[W,Y]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.04,0.56,0.04,Z,W*0.19,4.1,Y*0.19,J);let Q=new H0(new w8(0.34,0.35,4),Z);Q.rotation.y=Math.PI/4,Q.position.y=4.55,J.add(Q),I8(0.07,Z,0,4.78,0,J,8),T0(0.3,0.18,0.06,G0("#c8102e",{roughness:0.5}),0,3,0.1,J);let $=new H0(new L8(0.22,0.07,6,16),G0("#1d5e33"));return $.position.set(0,3.25,0.12),J.add($),J}function Yq(J){let Z=new b0,Q=G0("#f2f6fc",{roughness:0.95});I8(0.95,Q,0,0.8,0,Z,24),I8(0.68,Q,0,2,0,Z,24),I8(0.48,Q,0,2.95,0,Z,24);let $=G0("#141414",{roughness:0.4});for(let X of[1,-1])I8(0.06,$,X*0.16,3.05,0.42,Z,8);for(let X=0;X<3;X++)I8(0.07,$,0,1.75+X*0.28,0.66-Math.abs(X-1)*0.04,Z,8);let W=new H0(new w8(0.07,0.45,10),G0("#ff7a1a",{roughness:0.6}));W.rotation.x=Math.PI/2,W.position.set(0,2.95,0.65),Z.add(W);let Y=G0("#1b1b22",{roughness:0.5});Q8(0.5,0.5,0.06,20,Y,0,3.36,0,Z),Q8(0.32,0.34,0.55,20,Y,0,3.65,0,Z),Q8(0.345,0.345,0.1,20,G0("#c8102e"),0,3.45,0,Z);let K=new H0(new L8(0.5,0.12,8,24),G0(J()<0.5?"#c8102e":"#2d7d46",{roughness:0.9}));K.rotation.x=Math.PI/2,K.position.y=2.5,Z.add(K);for(let X of[1,-1]){let H=Q8(0.03,0.04,1.1,6,G0("#4a2f1d"),X*0.9,2.2,0,Z);H.rotation.z=X*-1}return Z}function Kq(){let J=new b0,Z=G0("#c41e2e",{roughness:0.35,metalness:0.2});Q8(0.08,0.1,1,10,G0("#222630",{metalness:0.6,roughness:0.4}),0,0.5,0,J),T0(0.9,1,0.7,Z,0,1.5,0,J);let Q=new H0(new k8(0.45,0.45,0.7,20,1,!1,0,Math.PI),Z);return Q.rotation.z=Math.PI/2,Q.rotation.y=Math.PI/2,Q.position.y=2,J.add(Q),T0(0.5,0.06,0.04,G0("#e8b64a",{metalness:1,roughness:0.25}),0,1.75,0.36,J),T0(0.92,0.12,0.72,G0("#eef3fb",{roughness:1}),0,2.42,0,J).scale.set(0.7,1,0.9),T0(0.42,0.28,0.03,G0("#fff6e4"),0,1.35,0.36,J),J}function Xq(){let J=new b0,Z=G0("#5a361f",{map:V8.plank,roughness:0.6});T0(2.4,0.12,1.1,Z,0,1,0,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.1,1,0.1,Z,Y*1.1,0.5,K*0.45,J);T0(2.3,0.5,0.06,Z,0,0.7,-0.5,J);for(let Y=0;Y<8;Y++){let K=T0(0.4,0.03,0.28,G0(Y%3?"#fff6e4":"#f3d9b0"),-0.7+Y%3*0.06,1.08+Y*0.03,-0.1+Y%2*0.05,J);K.rotation.y=Y*0.37%0.6-0.3}Q8(0.08,0.1,0.16,10,G0("#1a2a5a",{roughness:0.2,metalness:0.3}),0.55,1.14,0.1,J);let Q=Q8(0.01,0.05,0.6,6,G0("#f7f2e6"),0.55,1.4,0.1,J);Q.rotation.z=-0.35,Q8(0.12,0.16,0.05,12,G0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.08,-0.25,J),Q8(0.02,0.02,0.45,6,G0("#e8b64a",{metalness:1,roughness:0.3}),0.9,1.3,-0.25,J);let $=new H0(new w8(0.2,0.22,16,1,!0),G0("#2d7d46",{side:W5,emissive:"#ffcf7a",emissiveIntensity:0.5}));$.position.set(0.9,1.55,-0.25),J.add($),I8(0.07,G0("#fff2c4",{emissive:"#ffcf7a",emissiveIntensity:8}),0.9,1.47,-0.25,J,8),T0(0.7,0.08,0.7,Z,0,0.6,-1,J),T0(0.7,0.9,0.08,Z,0,1.05,-1.32,J);for(let[Y,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])T0(0.06,0.6,0.06,Z,Y*0.3,0.3,-1+K*0.3,J);Q8(0.08,0.1,3.2,8,G0("#f2f2f2"),1.6,1.6,-0.6,J);for(let Y=0;Y<6;Y++){let K=Q8(0.105,0.105,0.2,8,G0("#c8102e"),1.6,0.3+Y*0.5,-0.6,J);K.rotation.y=Y}I8(0.16,G0("#e8b64a",{metalness:1,roughness:0.25}),1.6,3.3,-0.6,J,12);let W=T0(1.3,0.32,0.06,G0("#7a2a2a",{map:V8.plank}),2.1,2.7,-0.6,J);return W.rotation.y=0.2,J}function Hq(){let J=new b0,Z=G0("#8a8fa0",{map:V8.brick,roughness:0.9,side:W5}),Q=new H0(new k8(1.4,1.5,1,28,1,!0),Z);Q.position.y=0.5,J.add(Q);let $=new H0(new L8(1.45,0.16,8,32),G0("#eef3fb",{roughness:1}));$.rotation.x=Math.PI/2,$.position.y=1.02,J.add($);let W=new H0(new W6(1.35,32),G0("#2e6fb0",{emissive:"#2a6dd8",emissiveIntensity:1.6,roughness:0.1,metalness:0.3}));W.rotation.x=-Math.PI/2,W.position.y=0.7,J.add(W);let Y=G0("#5a361f",{map:V8.plank});for(let X of[1,-1])T0(0.16,2.6,0.16,Y,X*1.3,1.3,0,J);T0(2.9,0.12,0.12,Y,0,2.3,0,J);let K=yZ({len:3.3,half:1.3,pitch:35*o9,eaveY:2.5,roofMat:G0("#7a2a2a",{map:V8.plank})});return J.add(K.group),Q8(0.25,0.2,0.35,12,G0("#6b4428",{map:V8.plank}),0.4,1.6,0,J),J}function qq(){let J=new b0,Z=G0("#5a361f",{map:V8.plank});for(let Y of[1,-1])T0(0.22,3.6,0.22,Z,Y*1,1.8,0,J);T0(2.5,0.25,0.3,Z,0,3.6,0,J);let Q=[];for(let Y=0;Y<=12;Y++){let K=Y/12;Q.push(new o(0.12+Math.pow(K,2.2)*0.62+(K>0.92?0.06:0),0.9-K*0.9))}let $=new H0(new $6(Q,32),G0("#e8b64a",{metalness:1,roughness:0.22,side:W5}));$.position.y=2.45,J.add($),I8(0.12,G0("#c9952e",{metalness:1,roughness:0.3}),0,2.4,0,J,10),T0(0.6,0.2,0.08,G0("#c8102e",{roughness:0.5}),0,3.35,0.15,J);let W=xZ(!1);return W.position.set(1.9,0,0.6),W.rotation.y=-0.6,W.scale.setScalar(1.25),J.add(W),{group:J,bell:$}}function xZ(J){let Z=new b0,Q=G0("#8a5a36",{roughness:0.9}),$=G0("#d9bf9a",{roughness:0.9}),W=new H0(new L5(0.32,0.9,6,12),Q);W.rotation.z=Math.PI/2,W.position.y=1.1,Z.add(W);for(let[H,q]of[[0.45,0.18],[0.45,-0.18],[-0.45,0.18],[-0.45,-0.18]])Q8(0.06,0.05,0.85,8,Q,H,0.45,q,Z);let Y=Q8(0.14,0.18,0.6,10,Q,0.68,1.45,0,Z);Y.rotation.z=-0.6,I8(0.24,Q,0.92,1.75,0,Z,14),I8(0.15,$,1.12,1.7,0,Z,12).scale.set(1.3,0.9,0.9),I8(0.07,J?G0("#ff2a2a",{emissive:"#ff1a1a",emissiveIntensity:9}):G0("#222"),1.3,1.72,0,Z,10);let X=G0("#d9c7a6",{roughness:0.7});for(let H of[1,-1]){let q=Q8(0.03,0.04,0.55,6,X,0.85,2.15,H*0.14,Z);q.rotation.x=H*0.4;let G=Q8(0.025,0.03,0.3,6,X,0.95,2.3,H*0.24,Z);G.rotation.z=-0.8}return I8(0.09,$,-0.75,1.25,0,Z,8),Z}function Gq(){let J=new b0;T0(1.5,0.8,1.1,G0("#6b4428",{map:V8.plank}),0,0.4,0,J),T0(1.56,0.12,1.16,G0("#eef3fb",{roughness:1}),0,0.82,0,J);let Z=["#c8102e","#2559c9","#e8b64a","#2d7d46","#9b2fae"];for(let Q=0;Q<5;Q++){let $=-0.5+Q*0.25,W=Q8(0.09,0.09,1,10,G0(Z[Q],{roughness:0.4}),$,1.3,Q%2*0.2-0.1,J);W.rotation.z=(Q-2)*0.08;let Y=new H0(new w8(0.11,0.25,10),G0("#f2f2f2"));Y.position.set($+(Q-2)*-0.07,1.92,Q%2*0.2-0.1),J.add(Y)}return J}function Uq(){let J=new b0,Z=G0("#e8b64a",{metalness:1,roughness:0.25}),Q=new H0(new L8(0.8,0.09,10,40),Z);Q.scale.set(0.75,1.2,1),Q.position.y=1.9,J.add(Q);let $=new H0(new W6(0.8,40),new r0({color:"#cfe2ff",metalness:1,roughness:0.04}));$.scale.set(0.75,1.2,1),$.position.set(0,1.9,0.01),J.add($);for(let W of[1,-1]){let Y=T0(0.08,1,0.08,Z,W*0.45,0.5,-0.15,J);Y.rotation.x=0.2}return I8(0.12,Z,0,3,0,J,12),J}function Vq(J){let Z=new b0,Q=new a9(0.08),$=G0("#e8b64a",{metalness:1,roughness:0.25});Q8(5.3,5.5,0.5,40,G0("#8a8fa0",{map:V8.brick}),0,0.25,0,Z);let W=new b0;W.userData.dynamic=!0,Z.add(W),Q8(5,5,0.22,40,G0("#7a1e24",{map:V8.plank,roughness:0.5}),0,0.6,0,W),Q8(0.55,0.55,4,20,G0("#f1ead9",{roughness:0.4}),0,2.6,0,W);let Y=E5(512,64,(V,U,F)=>{for(let N=0;N<16;N++)V.fillStyle=N%2?"#f6efe2":"#c42036",V.fillRect(N*U/16,0,U/16,F)}),K=new H0(new w8(5.8,2.4,32,1,!0),new r0({map:Y,side:W5,roughness:0.7}));K.position.y=5.75,W.add(K);let X=new H0(new k8(5.8,5.8,0.6,40,1,!0),G0("#e8b64a",{metalness:0.8,roughness:0.35,side:W5}));X.position.y=4.55,W.add(X),I8(0.35,$,0,7.1,0,W,16);let H=[],q=["#f4efe6","#e9c6d8","#d8c9a8","#cfdcf0"];for(let V=0;V<10;V++){let U=V/10*j8,F=3.7;Q8(0.05,0.05,4,8,$,Math.cos(U)*3.7,2.6,Math.sin(U)*3.7,W);let N=new b0,R=G0(q[V%q.length],{roughness:0.45}),D=new H0(new L5(0.28,0.8,6,12),R);D.rotation.z=Math.PI/2,N.add(D);let E=Q8(0.13,0.17,0.6,10,R,0.55,0.35,0,N);E.rotation.z=-0.5;let M=T0(0.5,0.25,0.24,R,0.85,0.62,0,N);M.rotation.z=-0.4,T0(0.4,0.08,0.3,G0("#c42036"),0,0.3,0,N);for(let[L,A]of[[0.35,0.12],[0.35,-0.12],[-0.35,0.12],[-0.35,-0.12]]){let k=Q8(0.05,0.04,0.6,6,R,L,-0.4,A,N);k.rotation.z=L>0?0.5:-0.5}let O=Q8(0.03,0.08,0.5,6,G0("#e8b64a",{metalness:0.6,roughness:0.4}),-0.6,0.1,0,N);O.rotation.z=0.9,N.position.set(Math.cos(U)*3.7,1.8,Math.sin(U)*3.7),N.rotation.y=-U-Math.PI,N.userData.phase=J()*j8,W.add(N),H.push(N)}for(let V=0;V<40;V++){let U=V/40*j8;Q.add(new w(Math.cos(U)*5.86,4.3,Math.sin(U)*5.86),V%2?"#ffd36b":"#fff1d6"),Q.add(new w(Math.cos(U)*5.86,4.8,Math.sin(U)*5.86),V%2?"#fff1d6":"#ff5a4f")}Q.build(W,5);let G=new b5("#ffcf8a",40,16,2);return G.position.y=3.5,Z.add(G),{group:Z,update(V){W.rotation.y=V*0.35;for(let U of H)U.position.y=1.8+Math.sin(V*2.2+U.userData.phase)*0.35;Q.update((U,F,N)=>F.copy(N).multiplyScalar((Math.floor(V*4)+U)%4<2?1:0.35))}}}function Fq(){let J=new b0,Z=15,Q=12,$=G0("#d9dde8",{metalness:0.8,roughness:0.35});for(let U of[1.8,-1.8])for(let F of[1,-1]){let N=Math.hypot(6,15),R=T0(0.4,N,0.4,$,F*3,7.5,U,J);R.rotation.z=F*Math.atan2(6,15)}T0(8,0.4,0.4,$,0,2.5,1.8,J),T0(8,0.4,0.4,$,0,2.5,-1.8,J),T0(9,0.4,5,G0("#5d5f6e",{map:V8.brick}),0,0.2,0,J);let W=new b0;W.userData.dynamic=!0,W.position.y=15,J.add(W);let Y=Q8(0.5,0.5,4,16,$,0,0,0,W);Y.rotation.x=Math.PI/2;let K=new a9(0.1),X=16;for(let U of[1,-1]){let F=new H0(new L8(12,0.14,8,120),$);F.position.z=U,W.add(F);let N=new H0(new L8(7.4399999999999995,0.08,6,80),$);N.position.z=U,W.add(N);for(let R=0;R<X;R++){let D=R/X*j8,E=Q8(0.06,0.06,12,6,$,Math.cos(D)*12/2,Math.sin(D)*12/2,U,W);E.rotation.z=D-Math.PI/2;for(let M=1;M<=6;M++){let O=M/6.5*12;K.add(new w(Math.cos(D)*O,Math.sin(D)*O,U*1.08),"#ffffff")}}for(let R=0;R<96;R++){let D=R/96*j8;K.add(new w(Math.cos(D)*12,Math.sin(D)*12,U*1.12),"#ffffff")}}let H=[],q=["#c42036","#2559c9","#e8b64a","#2d7d46","#e86a92","#f2f2f2"];for(let U=0;U<X;U++){let F=U/X*j8,N=new b0;N.position.set(Math.cos(F)*12,Math.sin(F)*12,0);let R=new b0;R.position.y=-1,T0(1.4,1.1,1.3,G0(q[U%q.length],{roughness:0.4,metalness:0.2}),0,0,0,R),T0(1.2,0.5,1.32,G0("#ffe2a8",{emissive:"#ffbf5e",emissiveIntensity:1.6}),0,0.15,0,R);let D=new H0(new k8(0.1,0.85,0.4,4),G0("#eef3fb",{roughness:1}));D.rotation.y=Math.PI/4,D.position.y=0.75,R.add(D),Q8(0.04,0.04,1.6,6,$,0,0.9,0,R),N.add(R),W.add(N),H.push(N)}K.build(W,4);let G=K.pos.map((U)=>Math.atan2(U.y,U.x)/j8+0.5),V=K.pos.map((U)=>Math.hypot(U.x,U.y)/12);return{group:J,update(U){W.rotation.z=U*0.06;for(let N of H)N.rotation.z=-W.rotation.z;let F=Math.floor(U/12)%2;K.update((N,R)=>{if(F===0)R.setHSL((G[N]+U*0.08)%1,0.9,0.6);else R.setHSL((V[N]*0.6-U*0.25+10)%1,0.85,0.6)})}}}function Eq(J,Z,Q){let $=[$J(2.4,3.2,1,Z,0.35).translate(0,2.6,0),$J(1.85,2.8,2,Z,0.35).translate(0,4.3,0),$J(1.25,2.4,3,Z,0.45).translate(0,5.8,0),tH(new k8(0.22,0.32,1.4,8).translate(0,0.7,0),"#3b2616")];$[3].computeVertexNormals();let W=SZ($),Y=new r0({vertexColors:!0,flatShading:!0,roughness:0.85}),K=[...Q],X=0;while(K.length<J+Q.length&&X++<J*20){let G=Z()*j8,V=64+Math.pow(Z(),0.7)*190,U=Math.cos(G)*V,F=Math.sin(G)*V;if(Math.hypot(U-49.5,F+49.5)<18)continue;K.push({x:U,z:F,s:0.9+Z()*1.5})}let H=new e6(W,Y,K.length),q=new N8;return K.forEach((G,V)=>{q.position.set(G.x,p5(G.x,G.z)-0.2,G.z),q.rotation.set((Z()-0.5)*0.06,Z()*j8,(Z()-0.5)*0.06),q.scale.set(G.s*(0.9+Z()*0.2),G.s*(0.85+Z()*0.35),G.s*(0.9+Z()*0.2)),q.updateMatrix(),H.setMatrixAt(V,q.matrix)}),H.castShadow=!0,H.receiveShadow=!0,H.computeBoundingSphere(),H}function Dq(J){let Z=new b0,Q=new r0({color:"#c7d3ea",flatShading:!0,roughness:1,fog:!0});for(let $=0;$<26;$++){let W=$/26*j8+J()*0.2,Y=380+J()*120,K=70+J()*110,X=new w8(60+J()*70,K,7,3),H=X.attributes.position;for(let G=0;G<H.count;G++)if(H.getY(G)<K/2-0.1)H.setXYZ(G,H.getX(G)*(0.85+fZ(H.getX(G),H.getY(G),$)*0.4),H.getY(G),H.getZ(G)*(0.85+fZ(H.getZ(G),$,H.getY(G))*0.4));X.computeVertexNormals();let q=new H0(X,Q);q.position.set(Math.cos(W)*Y,K/2-12,Math.sin(W)*Y),Z.add(q)}return Z}function Nq(J){J.updateMatrixWorld(!0);let Z=new Map,Q=[];J.traverse((W)=>{if(!W.isMesh||W.isInstancedMesh||Array.isArray(W.material))return;for(let H=W;H;H=H.parent)if(H.userData.dynamic)return;let Y=W.geometry.index?W.geometry.toNonIndexed():W.geometry.clone();Y.applyMatrix4(W.matrixWorld);let K=["position","normal","uv"];if(W.material.vertexColors)K.push("color");for(let H of Object.keys(Y.attributes))if(!K.includes(H))Y.deleteAttribute(H);if(!Y.attributes.uv)Y.setAttribute("uv",new e0(new Float32Array(Y.attributes.position.count*2),2));if(!Y.attributes.normal)Y.computeVertexNormals();Y.clearGroups();let X=W.material.uuid;if(!Z.has(X))Z.set(X,{mat:W.material,list:[],shadow:W.castShadow!==!1});Z.get(X).list.push(Y),Q.push(W)});let $=new b0;for(let{mat:W,list:Y}of Z.values()){let K=SZ(Y,!1);if(!K)continue;let X=new H0(K,W);X.castShadow=!W.emissiveIntensity||W.emissiveIntensity<1,X.receiveShadow=!0,$.add(X)}return Q.forEach((W)=>W.removeFromParent()),$}function RW(J,{lowQuality:Z}){iH();let Q=g5(2025),$={value:0},W=[],Y=[],K=[],X=[],H=oH();J.add(H.mesh),J.add(aH($)),J.add(rH()),J.add(Dq(Q));let q=new w(-0.42,0.5,-0.76).normalize(),G=new H0(new $8(26,32,16),new r8({color:new P0(2.4,2.35,2.1),fog:!1}));G.position.copy(q).multiplyScalar(820),J.add(G);let V=new t6(new z6({map:L6(),color:new P0(0.5,0.55,0.8),blending:y5,depthWrite:!1,fog:!1,transparent:!0}));V.position.copy(G.position),V.scale.setScalar(260),J.add(V),J.add(new BZ("#5468b8","#1a1c34",1.1));let U=new LZ("#b4c6ff",1.4);U.position.copy(q).multiplyScalar(90),U.castShadow=!0,U.shadow.mapSize.setScalar(Z?1024:4096);let F=U.shadow.camera;F.left=F.bottom=-62,F.right=F.top=62,F.near=10,F.far=220,U.shadow.bias=-0.0004,U.shadow.normalBias=0.04,J.add(U);let N=new b0;J.add(N);let R=new a9(0.085),D=new a9(0.1),E=[],M=eH(D);N.add(M.group),W.push({x:0,z:0,r:5.2});let O=[],L=[];for(let c=0;c<12;c++){let $0=15+c*30,d=Y6($0,15),K0=Wq();K0.position.copy(d),N.add(K0),W.push({x:d.x,z:d.z,r:0.35}),O.push(new w(d.x,3.75,d.z))}for(let c=0;c<12;c++){let $0=O[c],d=O[(c+1)%12],K0=16,W0=null;for(let Z0=0;Z0<=16;Z0++){let I=Z0/16,R0=$0.clone().lerp(d,I);if(R0.y-=Math.sin(I*Math.PI)*1.1,Z0>0&&Z0<16)R.add(R0.clone().setY(R0.y-0.1),K6[(c+Z0)%K6.length]);if(W0)L.push(W0,R0);W0=R0}let w0=new w(0,M.top-1.5,0),s=$0;for(let Z0=1;Z0<26;Z0++){let I=Z0/26,R0=w0.clone().lerp(s,I);if(R0.y-=Math.sin(I*Math.PI)*2.2,Math.hypot(R0.x,R0.z)>7.5&&Z0%2===0)R.add(R0,c%2?"#fff1d6":"#ffd36b")}}let A=new UZ(new U8().setFromPoints(L),new i7({color:"#15161d"}));J.add(A);let k=[];for(let c=0;c<4;c++)for(let $0 of[22.5,45,67.5])k.push(c*90+$0);let B=Z?4:12;k.forEach((c,$0)=>{let[d,K0]=Jq[$0],W0=Qq(d,K0,Q),w0=Y6(c,25);if(W0.group.position.copy(w0),W0.group.lookAt(0,0,0),N.add(W0.group),W0.group.updateMatrixWorld(!0),W0.bulbs.forEach((s)=>R.add(W0.group.localToWorld(s.p.clone()),s.c)),W0.icicles.forEach((s)=>E.push({p:W0.group.localToWorld(s.p.clone()),s:s.s})),$0%(12/B)===0){let s=new b5("#ffb867",14,10,2);s.position.copy(W0.group.localToWorld(W0.lamp.clone())),J.add(s)}W.push({x:w0.x,z:w0.z,r:2.7})});let S=[];for(let c=0;c<16;c++){let $0=11.25+c*22.5,d=(K0)=>Math.abs(($0-K0+540)%360-180)<13;if(d(0)||d(90)||d(180)||d(270)||d(135))continue;S.push({a:$0,r:41})}for(let c=0;c<18;c++){let $0=10+c*20;if(((K0,W0)=>Math.abs(($0-K0+540)%360-180)<W0)(315,24))continue;S.push({a:$0,r:54+Q()*3})}S.forEach((c,$0)=>{let d=$q(Q,$0),K0=Y6(c.a,c.r);K0.y=p5(K0.x,K0.z),d.group.position.copy(K0),d.group.lookAt(0,K0.y,0),d.group.rotateY((Q()-0.5)*0.3),N.add(d.group),d.group.updateMatrixWorld(!0),d.bulbs.forEach((W0)=>R.add(d.group.localToWorld(W0.p.clone()),W0.c)),d.icicles.forEach((W0)=>E.push({p:d.group.localToWorld(W0.p.clone()),s:W0.s})),W.push({x:K0.x,z:K0.z,r:Math.max(d.w,d.d)/2+0.6})});let z=Vq(Q),_=Y6(135,37);z.group.position.copy(_),N.add(z.group),W.push({x:_.x,z:_.z,r:5.6}),X.push(z.update);let v=Fq(),x=Y6(315,70);x.y=p5(x.x,x.z),v.group.position.copy(x),v.group.lookAt(0,x.y,0),N.add(v.group),W.push({x:x.x,z:x.z,r:5}),X.push(v.update);for(let[c,$0]of[[160,11],[300,32],[40,33],[205,47]]){let d=Yq(Q),K0=Y6(c,$0);K0.y=p5(K0.x,K0.z),d.position.copy(K0),d.lookAt(0,K0.y,0),N.add(d),W.push({x:K0.x,z:K0.z,r:1.1})}let h=[];for(let c=0;c<24;c++){let $0=c*15+7.5,d=(W0,w0)=>Math.abs(($0-W0+540)%360-180)<w0;if(d(0,9)||d(90,9)||d(180,9)||d(270,9)||d(135,14))continue;let K0=Y6($0,32+Q()*2);h.push({x:K0.x,z:K0.z,s:0.55+Q()*0.3}),W.push({x:K0.x,z:K0.z,r:1})}J.add(Eq(Z?380:900,Q,h));let p=new e6(new w8(0.045,1,6).rotateX(Math.PI).translate(0,-0.5,0),new r0({color:"#dff3ff",roughness:0.08,metalness:0.1,transparent:!0,opacity:0.85,emissive:"#7fb6ff",emissiveIntensity:0.15}),E.length),n=new N8;E.forEach((c,$0)=>{n.position.copy(c.p),n.scale.set(1,c.s,1),n.updateMatrix(),p.setMatrixAt($0,n.matrix)}),p.computeBoundingSphere(),J.add(p);let m=(c,$0,d,K0,W0,w0=3.2,s=3.2)=>{let Z0=Y6(K0,W0);d.position.copy(Z0),d.lookAt(0,0,0),N.add(d);let I=s9($0);return I.position.set(Z0.x,s,Z0.z),I.userData.baseY=s,J.add(I),K.push(I),Y.push({id:c,label:$0,pos:Z0,radius:w0,sprite:I}),Z0},r=m("letter","✉️ 산타에게 편지",Xq(),0,19.5,4,3.8);W.push({x:r.x,z:r.z,r:1.4}),r=m("card","\uD83D\uDC8C 크리스마스 카드",Kq(),90,19.5,3.8,3.4),W.push({x:r.x,z:r.z,r:0.7}),r=m("wish","\uD83C\uDFEE 소원 등 날리기",Hq(),180,19.5,4.2,4.2),W.push({x:r.x,z:r.z,r:1.7});let l=qq();r=m("sleigh","\uD83D\uDEF7 산타 썰매 부르기",l.group,270,19.5,4,4.6),W.push({x:r.x,z:r.z,r:1.3}),r=m("fireworks","\uD83C\uDF86 불꽃놀이",Gq(),45,10,3.4,2.9),W.push({x:r.x,z:r.z,r:0.9}),r=m("mirror","\uD83E\uDDDD 요정 꾸미기",Uq(),225,10,3.2,3.7),W.push({x:r.x,z:r.z,r:0.6});{let c=s9("\uD83C\uDF84 트리 불빛 바꾸기");c.position.set(0,4.2,7.3),c.userData.baseY=4.2,J.add(c),K.push(c),Y.push({id:"tree",label:"\uD83C\uDF84 트리 불빛 바꾸기",pos:new w(0,0,0),radius:9,sprite:c,ring:5.2})}R.build(J,5),D.build(M.group,5),N.add(Nq(N));let E0=0,D0=0,f0=D.pos.map((c)=>c.y/M.top),d0=D.pos.map((c)=>Math.atan2(c.z,c.x)/j8+0.5),a=[(c,$0,d,K0,W0)=>$0.copy(d).multiplyScalar(0.55+0.45*Math.sin(W0*2.2+K0)),(c,$0,d,K0,W0)=>$0.setRGB(1,0.78,0.45).multiplyScalar(0.25+0.75*Math.max(0,Math.sin(f0[c]*18-W0*4))**2),(c,$0,d,K0,W0)=>$0.setHSL((f0[c]*0.8+W0*0.15)%1,0.95,0.55),(c,$0,d,K0,W0)=>$0.set((c+Math.floor(W0*2))%2?"#ff2a3a":"#2aff7a").multiplyScalar(0.8),(c,$0,d,K0,W0)=>$0.setRGB(0.75,0.85,1).multiplyScalar(Math.sin(W0*5+K0*3)>0.92?2:0.25+0.2*Math.sin(d0[c]*j8*3+W0))];function X0(c,$0,d){H.uniforms.uTime.value=c,$.value=c,M.star.rotation.y=c*0.6;let K0=a[E0];D.update((W0,w0,s,Z0)=>K0(W0,w0,s,Z0,c)),R.update((W0,w0,s,Z0)=>w0.copy(s).multiplyScalar(0.62+0.38*Math.sin(c*1.6+Z0)));for(let W0 of X)W0(c);for(let W0 of K)W0.position.y=W0.userData.baseY+Math.sin(c*2+W0.position.x)*0.08;if(D0>0)D0=Math.max(0,D0-$0*0.5),l.bell.rotation.z=Math.sin(c*9)*0.35*D0;if(d){let W0=U.target.position;W0.set(d.position.x*0.5,0,d.position.z*0.5),W0.x=Math.max(-40,Math.min(40,W0.x)),W0.z=Math.max(-40,Math.min(40,W0.z)),U.position.copy(W0).addScaledVector(q,90),U.target.updateMatrixWorld()}}return{update:X0,colliders:W,hotspots:Y,moonDir:q,treeTop:M.top,cycleTree(){return E0=(E0+1)%a.length,E0},ringBell(){D0=1},setShadowQuality(c){U.shadow.mapSize.setScalar(c?1024:4096),U.shadow.map?.dispose(),U.shadow.map=null}}}function MW(J){let $=new U8,W=new Float32Array(J*4);for(let H=0;H<J*4;H++)W[H]=Math.random();$.setAttribute("position",new O8(new Float32Array(J*3),3)),$.setAttribute("seed",new O8(W,4));let Y={uTime:{value:0},uCenter:{value:new w},uMap:{value:L6()},uScale:{value:1},uWind:{value:1}},K=new _8({uniforms:Y,transparent:!0,depthWrite:!1,blending:y5,vertexShader:`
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
      }`}),X=new g9($,K);return X.frustumCulled=!1,{points:X,update(H,q,G){Y.uTime.value=H,Y.uCenter.value.copy(q),Y.uScale.value=G}}}var X6=[{name:"숲속 초록",body:"#2d8a4e",hat:"#c8102e",legs:"#f2f2f2"},{name:"산타 빨강",body:"#c8102e",hat:"#2d8a4e",legs:"#f2f2f2"},{name:"눈꽃 파랑",body:"#2f6fd0",hat:"#f2f2f2",legs:"#1b2b55"},{name:"라벤더",body:"#8e5bd6",hat:"#ffd36b",legs:"#f2f2f2"},{name:"진저 브라운",body:"#a0612d",hat:"#c8102e",legs:"#f6e3c4"},{name:"핑크 캔디",body:"#e86a92",hat:"#f2f2f2",legs:"#c8102e"},{name:"골드",body:"#d9a433",hat:"#7a1e24",legs:"#f2f2f2"},{name:"한밤 네이비",body:"#1d2a55",hat:"#ffd36b",legs:"#c8102e"}],m5=["#ffd9c0","#f1c19a","#d79b6e","#a56a43","#7a4a2a"],u5=(J,Z={})=>new r0({color:J,roughness:0.6,...Z});function WJ(J=X6[0],Z=m5[0]){let Q=new b0,$=new b0;Q.add($);let W={body:u5(J.body,{roughness:0.75}),hat:u5(J.hat,{roughness:0.8}),legs:u5(J.legs,{roughness:0.7}),skin:u5(Z,{roughness:0.55}),white:u5("#f7f7f2",{roughness:0.95}),dark:u5("#1a1414",{roughness:0.4}),gold:u5("#e8b64a",{metalness:1,roughness:0.3}),cheek:u5("#ff8f9a",{roughness:0.6,transparent:!0,opacity:0.55}),shoe:u5("#5b2f1a",{roughness:0.5})},Y=(E,M,O,L,A,k=$)=>{let B=new H0(E,M);return B.position.set(O,L,A),B.castShadow=!0,k.add(B),B},K=[];for(let E of[1,-1]){let M=new b0;M.position.set(E*0.13,0.62,0),$.add(M),Y(new L5(0.1,0.32,4,10),W.legs,0,-0.26,0,M);let O=Y(new L5(0.09,0.16,4,10),W.shoe,0,-0.5,0.06,M);O.rotation.x=Math.PI/2;let L=Y(new w8(0.06,0.18,8),W.shoe,0,-0.44,0.25,M);L.rotation.x=-0.6,K.push(M)}let X=Y(new $6([new o(0,0),new o(0.4,0),new o(0.36,0.2),new o(0.3,0.45),new o(0.26,0.62),new o(0.12,0.7),new o(0,0.7)],20),W.body,0,0.6,0);for(let E=0;E<10;E++){let M=E/10*Math.PI*2,O=Y(new w8(0.09,0.16,4),W.body,Math.sin(M)*0.36,0.56,Math.cos(M)*0.36);O.rotation.x=Math.PI}Y(new k8(0.33,0.33,0.08,20),W.dark,0,0.83,0),Y(new p8(0.14,0.11,0.04),W.gold,0,0.83,0.33);for(let E=0;E<3;E++)Y(new $8(0.03,8,6),W.gold,0,0.98+E*0.1,0.27-E*0.03);let H=Y(new L8(0.15,0.06,8,16),W.white,0,1.28,0);H.rotation.x=Math.PI/2;let q=[];for(let E of[1,-1]){let M=new b0;M.position.set(E*0.3,1.18,0),$.add(M);let O=Y(new L5(0.075,0.3,4,10),W.body,E*0.04,-0.2,0,M);O.rotation.z=E*0.15,Y(new $8(0.08,12,10),W.skin,E*0.07,-0.44,0,M),Y(new L8(0.07,0.03,6,12),W.white,E*0.065,-0.37,0,M).rotation.x=Math.PI/2,q.push(M)}let G=new b0;G.position.y=1.62,$.add(G),Y(new $8(0.32,24,18),W.skin,0,0,0,G);for(let E of[1,-1]){Y(new $8(0.045,10,8),W.dark,E*0.11,0.03,0.28,G),Y(new $8(0.015,6,4),W.white,E*0.1+0.012,0.05,0.32,G);let M=Y(new $8(0.06,10,8),W.cheek,E*0.19,-0.07,0.24,G);M.scale.set(1,0.6,0.4),M.castShadow=!1;let O=Y(new w8(0.08,0.32,10),W.skin,E*0.34,0.06,-0.02,G);O.rotation.z=E*-1.25,O.rotation.x=-0.25}Y(new $8(0.05,10,8),W.skin,0,-0.03,0.31,G);let V=Y(new L8(0.07,0.014,6,16,Math.PI),W.dark,0,-0.1,0.285,G);V.rotation.z=Math.PI;let U=new b0;U.position.y=0.18,G.add(U);let F=Y(new L8(0.3,0.07,10,24),W.white,0,0,0,U);F.rotation.x=Math.PI/2;let N=new b0;U.add(N),Y(new w8(0.3,0.75,20,3),W.hat,0,0.37,0,N);let R=Y(new $8(0.09,12,10),W.white,0,0.76,0,N);N.rotation.x=-0.35;let D=Y(new $8(0.05,10,8),W.gold,0,0.82,0,N);return D.visible=!1,Q.userData={body:$,legs:K,arms:q,head:G,hat:U,hatTip:N,pom:R,mats:W,phase:Math.random()*10},Q}function BW(J,Z,Q){let $=J.userData.mats;if($.body.color.set(Z.body),$.hat.color.set(Z.hat),$.legs.color.set(Z.legs),Q)$.skin.color.set(Q)}function r9(J,Z,Q,$=!1,W=0){let Y=J.userData;Y.phase+=Z*(4+Q*8)*(Q>0.02?1:0.3);let K=Y.phase,X=Math.sin(K)*0.7*Q;if($)Y.legs[0].rotation.x=-0.5,Y.legs[1].rotation.x=0.3,Y.arms[0].rotation.z=2.4,Y.arms[1].rotation.z=-2.4;else Y.legs[0].rotation.x=X,Y.legs[1].rotation.x=-X,Y.arms[0].rotation.x=-X*0.8,Y.arms[1].rotation.x=X*0.8,Y.arms[0].rotation.z=0.08,Y.arms[1].rotation.z=W>0?-2.6+Math.sin(K*3)*0.35:-0.08;Y.body.position.y=$?0:Math.abs(Math.sin(K))*0.07*Q+Math.sin(K*0.5)*0.01,Y.body.rotation.z=Math.sin(K)*0.04*Q,Y.head.rotation.y=Math.sin(K*0.21)*0.15*(1-Q),Y.hatTip.rotation.z=Math.sin(K)*0.18*Q+Math.sin(K*0.3)*0.05,Y.hatTip.rotation.x=-0.35-Q*0.25,Y.extra?.(Z,K,Q)}var hZ=(J,Z)=>new r0({color:J,emissive:J,emissiveIntensity:Z,roughness:0.3});function c8(J,Z,Q,$=0,W=0,Y=0){let K=new H0(J,Z);return K.position.set($,W,Y),K.castShadow=!0,Q.add(K),K}function zW(J,Z,Q){let $=new $8(J,24,18,Math.PI/2+Z,Math.PI*2-Z*2,0,Math.PI*0.62),W=Q.clone();return W.side=W5,new H0($,W)}var Oq={rudolph:{outfit:{body:"#7a4a2a",hat:"#7a4a2a",legs:"#5a3520"},dress(J){let Z=J.userData,Q=new r0({color:"#7a4a2a",roughness:0.95}),$=new r0({color:"#f3e2c4",roughness:0.95}),W=new r0({color:"#d9c09a",roughness:0.7});Z.hat.visible=!1;let Y=zW(0.37,1.05,Q);Y.position.set(0,0.03,-0.02),Y.castShadow=!0,Z.head.add(Y);for(let q of[1,-1]){let G=new b0;G.position.set(q*0.17,0.3,-0.04),G.rotation.z=q*-0.45,Z.head.add(G),c8(new k8(0.03,0.045,0.5,8),W,G,0,0.25,0);for(let[U,F,N]of[[0.18,0.22,0.9],[0.34,0.18,0.8],[0.42,0.16,-0.7]]){let R=c8(new k8(0.02,0.028,F,6),W,G,q*Math.sin(N)*F*0.5,U+Math.cos(Math.abs(N))*F*0.5,0);R.rotation.z=-q*N}let V=c8(new $8(0.08,10,8),Q,Z.head,q*0.3,0.2,-0.05);V.scale.set(0.5,1.2,0.35),V.rotation.z=q*-0.8}c8(new $8(0.075,14,12),hZ("#ff2a2a",7),Z.head,0,-0.03,0.33),c8(new $8(0.2,16,12),$,Z.body,0,1,0.24).scale.set(1,1.3,0.35),c8(new $8(0.09,10,8),$,Z.body,0,0.72,-0.36);let X=c8(new L8(0.17,0.035,8,20),new r0({color:"#c8102e",roughness:0.5}),Z.body,0,1.27,0);X.rotation.x=Math.PI/2;let H=c8(new $8(0.065,14,10),new r0({color:"#f2c14e",metalness:1,roughness:0.25}),Z.body,0,1.19,0.18);Z.extra=(q,G,V)=>{H.position.x=Math.sin(G*2)*0.02*(0.3+V)}}},snowqueen:{outfit:{body:"#bfe3ff",hat:"#ffffff",legs:"#8fc1ff"},dress(J){let Z=J.userData,Q=new r0({color:"#eef3ff",roughness:0.55}),$=hZ("#9fdcff",2.2),W=new r0({color:"#e6ecf5",metalness:1,roughness:0.18});Z.hat.visible=!1;let Y=zW(0.345,0.85,Q);Y.position.set(0,0.03,-0.01),Z.head.add(Y),c8(new L5(0.2,0.55,6,14),Q,Z.head,0,-0.38,-0.16).scale.set(1.25,1,0.6);let X=new b0;X.position.set(0,0.24,-0.02),X.rotation.x=-0.15,Z.head.add(X);let H=c8(new L8(0.2,0.022,8,28),W,X);H.rotation.x=Math.PI/2;for(let M=0;M<7;M++){let O=M/7*Math.PI*2,L=M===0?0.32:0.14+M%2*0.08;c8(new w8(0.035,L,6),$,X,Math.sin(O)*0.2,L/2,Math.cos(O)*0.2).rotation.set(Math.cos(O)*0.25,0,-Math.sin(O)*0.25)}let q=new $6([new o(0.27,0),new o(0.33,-0.15),new o(0.45,-0.45),new o(0.58,-0.75),new o(0.62,-0.8),new o(0,-0.8)],28),G=new r0({color:"#cbe9ff",roughness:0.35,metalness:0.15,emissive:"#5fb6ff",emissiveIntensity:0.18});c8(q,G,Z.body,0,0.85,0);let V=new r0({color:"#a8d8ff",transparent:!0,opacity:0.55,side:W5,roughness:0.2,emissive:"#5fb6ff",emissiveIntensity:0.3}),U=new H0(new k8(0.3,0.7,1.25,20,1,!0,Math.PI*0.62,Math.PI*0.76),V);U.position.set(0,0.68,-0.04),Z.body.add(U);let F=new b0;F.position.set(0.07,-0.44,0.02),F.rotation.x=-1.1,Z.arms[0].add(F),c8(new k8(0.015,0.02,0.6,8),W,F,0,0.25,0);let N=c8(new l9(0.08),hZ("#e8f6ff",6),F,0,0.58,0),R=new b0;R.position.y=1.2,J.add(R);let D=[];for(let M=0;M<6;M++){let O=c8(new l9(0.045),$,R);O.userData.a=M/6*Math.PI*2,D.push(O)}let E=0;Z.extra=(M)=>{E+=M,N.rotation.y+=M*3,N.scale.setScalar(1+Math.sin(E*6)*0.2);for(let O of D){let L=O.userData.a+E*1.2;O.position.set(Math.cos(L)*0.75,Math.sin(E*2+O.userData.a*2)*0.35,Math.sin(L)*0.75),O.rotation.y+=M*4}}}}};function _W(J,Z){let Q=Oq[J],$=WJ(Q.outfit,Z);return Q.dress($),$}var W9=Math.PI*2;class LW{constructor(J=6000){this.max=J,this.pos=new Float32Array(J*3),this.col=new Float32Array(J*3),this.vel=new Float32Array(J*3),this.base=new Float32Array(J*3),this.life=new Float32Array(J),this.maxLife=new Float32Array(J),this.drag=new Float32Array(J),this.grav=new Float32Array(J),this.next=0;let Z=new U8;Z.setAttribute("position",new O8(this.pos,3).setUsage(tJ)),Z.setAttribute("color",new O8(this.col,3).setUsage(tJ)),this.points=new g9(Z,new o7({size:0.42,map:L6(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:y5,sizeAttenuation:!0})),this.points.frustumCulled=!1}emit(J,Z,Q,$,{drag:W=0,grav:Y=0}={}){let K=this.next;this.next=(this.next+1)%this.max,this.pos.set([J.x,J.y,J.z],K*3),this.vel.set([Z.x,Z.y,Z.z],K*3),this.base.set([Q.r,Q.g,Q.b],K*3),this.life[K]=$,this.maxLife[K]=$,this.drag[K]=W,this.grav[K]=Y}update(J,Z){for(let Q=0;Q<this.max;Q++){if(this.life[Q]<=0){if(this.col[Q*3]!==0)this.col[Q*3]=this.col[Q*3+1]=this.col[Q*3+2]=0;continue}this.life[Q]-=J;let $=Q*3,W=Math.exp(-this.drag[Q]*J);this.vel[$]*=W,this.vel[$+1]=this.vel[$+1]*W-this.grav[Q]*J,this.vel[$+2]*=W,this.pos[$]+=this.vel[$]*J,this.pos[$+1]+=this.vel[$+1]*J,this.pos[$+2]+=this.vel[$+2]*J;let Y=Math.max(0,this.life[Q]/this.maxLife[Q]),K=Y<0.35?Math.sin(Z*40+Q)>0?1:0.2:1,X=Y*Y*K;this.col[$]=this.base[$]*X,this.col[$+1]=this.base[$+1]*X,this.col[$+2]=this.base[$+2]*X}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}var YJ=[[2,0.35,0.35],[2,1.5,0.4],[0.4,1.9,0.8],[0.5,1,2.2],[1.8,0.6,1.9],[1.8,1.8,1.8]];function CW(J,Z){let Q=new LW(9000);J.add(Q.points);let $=[],W=new b5("#ffffff",0,140,1.6);W.userData.t=9,J.add(W);let Y=new w,K=new P0;function X(A,k=0){$.push({p:A.clone(),v:new w((Math.random()-0.5)*4,24+Math.random()*8,(Math.random()-0.5)*4),fuse:1.3+Math.random()*0.6,delay:k,col:YJ[Math.floor(Math.random()*YJ.length)],col2:YJ[Math.floor(Math.random()*YJ.length)],type:Math.floor(Math.random()*4),launched:!1})}function H(A){let[B,S,z]=A.col;W.color.setRGB(B,S,z).multiplyScalar(0.3),W.position.copy(A.p),W.userData.t=0;for(let _=0;_<260;_++){let v;if(A.type===1){let p=_/260*W9;v=Y.set(Math.cos(p),Math.sin(p)*0.3+(Math.random()-0.5)*0.08,Math.sin(p)).normalize()}else if(A.type===2){let p=_/260*W9,n=16*Math.sin(p)**3,m=13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p);v=Y.set(n/17,m/17,(Math.random()-0.5)*0.1)}else{let p=Math.random()*2-1,n=Math.random()*W9,m=Math.sqrt(1-p*p);v=Y.set(m*Math.cos(n),p,m*Math.sin(n))}let x=A.type===2?11:12+Math.random()*3,h=_%3===0?A.col2:A.col;Q.emit(A.p,v.clone().multiplyScalar(x),K.setRGB(h[0],h[1],h[2]),1.8+Math.random()*0.9,{drag:1.6,grav:3.2})}if(A.type===3)for(let _=0;_<140;_++){let v=Math.random()*2-1,x=Math.random()*W9,h=Math.sqrt(1-v*v);Q.emit(A.p,Y.set(h*Math.cos(x),v,h*Math.sin(x)).multiplyScalar(6),K.setRGB(1.8,1.3,0.5),3.2,{drag:1,grav:2.2})}Z?.boom(A.p)}let q=new k8(0.42,0.3,0.85,14,1,!0),G=new r0({color:"#ffb35c",emissive:"#ff8a2a",emissiveIntensity:3.2,side:W5,roughness:0.6}),V=new r8({color:new P0(6,4,1.5)}),U=[];function F(A,k){let B=new b0;B.add(new H0(q,G));let S=new H0(new $8(0.1,8,6),V);if(S.position.y=-0.38,B.add(S),B.position.copy(A),J.add(B),U.push({g:B,rising:k,seed:Math.random()*100,drift:new w((Math.random()-0.5)*0.6,0,(Math.random()-0.5)*0.6),target:38+Math.random()*34}),U.length>80){let z=U.shift();J.remove(z.g)}}let N=new b0;{let A=new r0({color:"#c41e2e",roughness:0.35,metalness:0.25}),k=new r0({color:"#e8b64a",metalness:1,roughness:0.25}),B=new H0(new p8(2.4,1,1.5),A);B.position.y=0.9,N.add(B);let S=new H0(new p8(0.4,1,1.5),A);S.position.set(-1.1,1.6,0),N.add(S);let z=new H0(new k8(0.5,0.5,1.5,16,1,!1,0,Math.PI),A);z.rotation.x=Math.PI/2,z.position.set(1.2,0.9,0),N.add(z);for(let l of[0.6,-0.6]){let E0=new H0(new L8(1.5,0.06,6,30,Math.PI*0.7),k);E0.rotation.z=Math.PI*1.15,E0.position.set(0.2,1.2,l),N.add(E0)}let _=new b0,v=new H0(new $8(0.6,16,12),A);v.scale.set(1,1.15,1),_.add(v);let x=new H0(new $8(0.32,16,12),new r0({color:"#f1c19a"}));x.position.y=0.85,_.add(x);let h=new H0(new $8(0.32,16,12),new r0({color:"#f7f7f2",roughness:1}));h.scale.set(1,1.2,0.8),h.position.set(0.12,0.62,0),_.add(h);let p=new H0(new w8(0.3,0.6,16),A);p.position.y=1.25,p.rotation.z=0.4,_.add(p);let n=new H0(new $8(0.1,8,6),h.material);n.position.set(-0.22,1.5,0),_.add(n),_.position.set(-0.4,1.9,0),N.add(_);let m=new H0(new $8(0.6,14,10),new r0({color:"#7a5a3a",roughness:1}));m.position.set(-0.9,1.9,0.2),N.add(m),[[8.4,0],[5.9,0.75],[5.9,-0.75],[3.4,0.75],[3.4,-0.75]].forEach(([l,E0],D0)=>{let f0=xZ(D0===0);f0.scale.setScalar(0.9),f0.position.set(l,0.2,E0),f0.userData.phase=D0,N.add(f0)}),N.visible=!1,N.scale.setScalar(1.3),J.add(N)}let R=-1,D=26,E=[],M=new p8(0.6,0.4,0.04),O=new r0({color:"#fff6e4",emissive:"#ffe2a8",emissiveIntensity:0.6});function L(A,k){let B=new H0(M,O),S=new H0(new W6(0.07,12),new r8({color:new P0(2.5,0.2,0.2)}));S.position.z=0.025,B.add(S),B.position.copy(A),J.add(B),E.push({m:B,from:A.clone(),to:k.clone(),t:0})}return{fireworksShow(A){for(let B=0;B<9;B++){let S=A.clone().add(new w((Math.random()-0.5)*30,0,(Math.random()-0.5)*30));X(S,B*0.55+Math.random()*0.3)}},launchLantern(A){F(A.clone().add(new w(0,2.2,0)),!0)},restoreLanterns(A){for(let k=0;k<A;k++){let B=Math.random()*W9,S=10+Math.random()*45;F(new w(Math.cos(B)*S,36+Math.random()*34,Math.sin(B)*S),!1)}},callSleigh(){if(R>=0)return!1;return R=0,N.visible=!0,Z?.sleighBells(D),!0},sendLetter:L,update(A,k){for(let B=$.length-1;B>=0;B--){let S=$[B];if(S.delay>0){S.delay-=A;continue}if(!S.launched)S.launched=!0,Z?.whoosh();if(S.v.y-=9*A,S.p.addScaledVector(S.v,A),S.fuse-=A,Q.emit(S.p,Y.set((Math.random()-0.5)*1.5,-2,(Math.random()-0.5)*1.5),K.setRGB(2.5,1.6,0.7),0.6,{drag:2}),S.fuse<=0)H(S),$.splice(B,1)}W.userData.t+=A,W.intensity=Math.max(0,1-W.userData.t/0.9)*700;for(let B of U){let S=B.g.position.y;if(B.rising&&S<B.target)B.g.position.y+=A*(1+Math.min(1.5,(S-2)*0.05));else B.rising=!1,B.g.position.y+=Math.sin(k*0.3+B.seed)*0.004;B.g.position.x+=(B.drift.x+Math.sin(k*0.4+B.seed)*0.25)*A,B.g.position.z+=(B.drift.z+Math.cos(k*0.35+B.seed)*0.25)*A,B.g.rotation.y+=A*0.2,B.g.children[1].scale.setScalar(0.85+Math.sin(k*12+B.seed)*0.15)}if(R>=0){R+=A;let B=R/D,S=B*W9*1.25-Math.PI/2,z=46-B*10,_=16+Math.sin(B*Math.PI)*14+B*30,v=new w(Math.cos(S)*z,_,Math.sin(S)*z),x=new w(Math.cos(S+0.05)*z,_+0.2,Math.sin(S+0.05)*z);N.position.copy(v),N.lookAt(x),N.rotateY(-Math.PI/2),N.rotation.z+=Math.sin(k*2)*0.03;for(let p of N.children)if(p.userData.phase!==void 0)p.position.y=0.2+Math.sin(k*6+p.userData.phase)*0.25;let h=v.clone().addScaledVector(x.sub(v).normalize(),-2);for(let p=0;p<10;p++)Q.emit(h,Y.set((Math.random()-0.5)*1.5,(Math.random()-0.5)*1.5-1,(Math.random()-0.5)*1.5),K.setRGB(3,2.3,0.9),2.4,{drag:0.6,grav:0.4});if(B>=1)R=-1,N.visible=!1}for(let B=E.length-1;B>=0;B--){let S=E[B];S.t+=A/4;let z=Math.min(1,S.t),_=z*z*(3-2*z);if(S.m.position.lerpVectors(S.from,S.to,_),S.m.position.y+=Math.sin(z*Math.PI)*8,S.m.rotation.set(Math.sin(k*3)*0.3,k*2,Math.cos(k*2)*0.2),Math.random()<0.6)Q.emit(S.m.position,Y.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5),K.setRGB(2.4,2.2,1.5),1.2,{drag:1});if(z>=1)J.remove(S.m),E.splice(B,1)}Q.update(A,k)}}}var Rq={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Mq=(J)=>12*(Number(J.at(-1))+1)+Rq[J[0]]+(J[1]==="#"?1:J[1]==="b"?-1:0),bZ=(J)=>440*Math.pow(2,(J-69)/12),zq={C:{v:[55,60,64],b:36},F:{v:[57,60,65],b:41},G:{v:[55,59,62],b:43},G7:{v:[53,59,62],b:43},D7:{v:[54,57,60],b:38},Am:{v:[57,60,64],b:45}};function kW(J){return J.trim().split(/\s+/).map((Z)=>{let[Q,$]=Z.split(":");return[Q==="R"?null:Mq(Q),Number($)]})}var PW=[{bpm:132,bar:4,oct:12,melody:kW(`
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  E4:1 D4:1 D4:1 E4:1  D4:2 G4:2
      E4:1 E4:1 E4:2  E4:1 E4:1 E4:2  E4:1 G4:1 C4:1.5 D4:0.5  E4:4
      F4:1 F4:1 F4:1.5 F4:0.5  F4:1 E4:1 E4:1 E4:0.5 E4:0.5  G4:1 G4:1 F4:1 D4:1  C4:4`),chords:"C C C C F C D7 G C C C C F C G7 C".split(" "),jingle:!0},{bpm:84,bar:3,oct:12,melody:kW(`
      G4:1.5 A4:0.5 G4:1 E4:3  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 B4:3  C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      A4:2 A4:1 C5:1.5 B4:0.5 A4:1  G4:1.5 A4:0.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:0.5 B4:1  C5:3 E5:3
      C5:1 G4:1 E4:1 G4:1.5 F4:0.5 D4:1  C4:6`),chords:"C C C C G7 G7 C C F F C C F F C C G7 G7 C C C G7 C C".split(" "),jingle:!1}];function AW(){let J=null,Z,Q,$,W,Y,K=!0,X=null,H={song:0,bar:0,time:0,events:null};function q(){if(J)return;let M=window.AudioContext||window.webkitAudioContext;if(!M)return;J=new M,Z=J.createDynamicsCompressor(),Z.threshold.value=-14,Z.ratio.value=4;let O=J.createGain();O.gain.value=0.85,Z.connect(O).connect(J.destination),W=J.createConvolver();let L=J.sampleRate*3,A=J.createBuffer(2,L,J.sampleRate);for(let S=0;S<2;S++){let z=A.getChannelData(S);for(let _=0;_<L;_++)z[_]=(Math.random()*2-1)*Math.pow(1-_/L,3.2)}W.buffer=A;let k=J.createGain();k.gain.value=0.32,W.connect(k).connect(Z),Q=J.createGain(),Q.gain.value=K?0.42:0,Q.connect(Z),Q.connect(W),$=J.createGain(),$.gain.value=0.7,$.connect(Z),$.connect(W),Y=J.createBuffer(1,J.sampleRate*2,J.sampleRate);let B=Y.getChannelData(0);for(let S=0;S<B.length;S++)B[S]=Math.random()*2-1}function G(M,O,L=0.25,A=1.8,k=Q){let B=bZ(O),S=J.createOscillator();S.frequency.value=B;let z=J.createOscillator();z.frequency.value=B*3.5;let _=J.createGain();_.gain.setValueAtTime(B*2.2,M),_.gain.exponentialRampToValueAtTime(B*0.05,M+A*0.7),z.connect(_).connect(S.frequency);let v=J.createGain();v.gain.setValueAtTime(0,M),v.gain.linearRampToValueAtTime(L,M+0.004),v.gain.exponentialRampToValueAtTime(0.0005,M+A),S.connect(v).connect(k);let x=J.createOscillator();x.frequency.value=B*2;let h=J.createGain();h.gain.setValueAtTime(L*0.25,M),h.gain.exponentialRampToValueAtTime(0.0005,M+A*0.4),x.connect(h).connect(k);for(let p of[S,z,x])p.start(M),p.stop(M+A+0.05)}function V(M,O,L){let A=J.createBiquadFilter();A.type="lowpass",A.frequency.value=1100,A.Q.value=0.4;let k=J.createGain();k.gain.setValueAtTime(0,M),k.gain.linearRampToValueAtTime(0.05,M+0.35),k.gain.setValueAtTime(0.05,M+L-0.2),k.gain.linearRampToValueAtTime(0,M+L+0.25),A.connect(k).connect(Q);for(let B of O)for(let S of[-7,7]){let z=J.createOscillator();z.type="sawtooth",z.frequency.value=bZ(B),z.detune.value=S,z.connect(A),z.start(M),z.stop(M+L+0.3)}}function U(M,O,L){let A=J.createOscillator();A.type="triangle",A.frequency.value=bZ(O);let k=J.createGain();k.gain.setValueAtTime(0,M),k.gain.linearRampToValueAtTime(0.22,M+0.01),k.gain.exponentialRampToValueAtTime(0.01,M+L),A.connect(k).connect(Q),A.start(M),A.stop(M+L+0.05)}function F(M,O,{type:L="highpass",freq:A=6000,q:k=0.7,vel:B=0.08,dest:S=Q,sweep:z}={}){let _=J.createBufferSource();_.buffer=Y;let v=J.createBiquadFilter();if(v.type=L,v.frequency.setValueAtTime(A,M),z)v.frequency.exponentialRampToValueAtTime(z,M+O);v.Q.value=k;let x=J.createGain();x.gain.setValueAtTime(B,M),x.gain.exponentialRampToValueAtTime(0.0005,M+O),_.connect(v).connect(x).connect(S),_.start(M,Math.random()*1.5),_.stop(M+O+0.02)}function N(M){let O=[],L=0;for(let[A,k]of M.melody){let B=Math.floor(L/M.bar+0.000001);(O[B]||=[]).push({m:A,at:L-B*M.bar,d:k}),L+=k}return O}function R(){let M=PW[H.song];if(!H.events)H.events=N(M);let O=60/M.bpm,L=H.time,A=zq[M.chords[H.bar]],k=M.bar*O;if(V(L,A.v,k),M.bar===4)U(L,A.b,O*1.8),U(L+O*2,A.b+7,O*1.8);else U(L,A.b,k*0.9);for(let B of H.events[H.bar]||[]){if(B.m===null)continue;G(L+B.at*O,B.m+M.oct,0.2,Math.max(1.2,B.d*O*2))}if(M.jingle)for(let B=0;B<M.bar;B++)F(L+(B+0.5)*O,0.12,{vel:0.05});if(H.time+=k,H.bar++,H.bar>=M.chords.length)H.song=(H.song+1)%PW.length,H.bar=0,H.events=null,H.time+=O*2}function D(){if(!J)return;while(H.time<J.currentTime+0.6)R()}function E(){if(!J||X)return;H.time=J.currentTime+0.2,X=setInterval(D,120),D()}return{init(){if(q(),J?.state==="suspended")J.resume();E()},get musicOn(){return K},toggleMusic(){if(K=!K,J)Q.gain.setTargetAtTime(K?0.42:0,J.currentTime,0.3);return K},chime(){if(!J)return;let M=J.currentTime;[84,88,91,96].forEach((O,L)=>G(M+L*0.07,O,0.18,1.4,$))},magic(){if(!J)return;let M=J.currentTime;[79,83,86,91,95,98].forEach((O,L)=>G(M+L*0.09,O,0.12,1.6,$)),F(M,1.2,{type:"bandpass",freq:3000,sweep:9000,vel:0.05,dest:$})},whoosh(){if(!J)return;F(J.currentTime,1.1,{type:"bandpass",freq:500,sweep:3500,q:1.2,vel:0.12,dest:$})},boom(){if(!J)return;let M=J.currentTime;F(M,1.6,{type:"lowpass",freq:500,sweep:80,q:0.8,vel:0.5,dest:$});let O=J.createOscillator();O.frequency.setValueAtTime(110,M),O.frequency.exponentialRampToValueAtTime(35,M+0.5);let L=J.createGain();L.gain.setValueAtTime(0.4,M),L.gain.exponentialRampToValueAtTime(0.001,M+0.6),O.connect(L).connect($),O.start(M),O.stop(M+0.65);for(let A=0;A<14;A++)F(M+0.35+Math.random()*1.1,0.03,{freq:4000,vel:0.08,dest:$})},sleighBells(M){if(!J)return;let O=J.currentTime;for(let L=0;L<M*4;L++){let A=O+L*0.25+Math.random()*0.04,k=Math.sin(L/(M*4)*Math.PI);if(F(A,0.14,{freq:6500,vel:0.09*k,dest:$}),L%2===0)G(A,96+(L%4?4:0),0.05*k,0.4,$)}},step(){if(!J)return;F(J.currentTime,0.09,{type:"bandpass",freq:1400+Math.random()*900,q:0.9,vel:0.06,dest:$})},jump(){if(!J)return;G(J.currentTime,91,0.06,0.4,$)}}}var s8=(J)=>document.getElementById(J);function x0(J,Z={},...Q){let $=document.createElement(J);for(let[W,Y]of Object.entries(Z))if(W==="class")$.className=Y;else if(W==="text")$.textContent=Y;else if(W.startsWith("on"))$.addEventListener(W.slice(2),Y);else if(W==="style")$.style.cssText=Y;else $.setAttribute(W,Y);for(let W of Q)if(W!=null)$.append(W);return $}var Bq=null;function Y9(...J){let Z=s8("modalBody");Z.replaceChildren(...J),s8("modal").hidden=!1,document.exitPointerLock?.();let Q=Z.querySelector("input, textarea");if(Q&&matchMedia("(pointer: fine)").matches)setTimeout(()=>Q.focus(),50)}function K9(){s8("modal").hidden=!0,Bq?.()}function XJ(){return!s8("modal").hidden}s8("modalClose").addEventListener("click",K9);s8("modal").addEventListener("pointerdown",(J)=>{if(J.target.id==="modal")K9()});var wW;function g8(J,Z=2600){let Q=s8("toast");Q.textContent=J,Q.hidden=!1,clearTimeout(wW),wW=setTimeout(()=>Q.hidden=!0,Z)}var t9=[{id:"night",name:"눈 내리는 밤",css:"design-night"},{id:"red",name:"산타 레드",css:"design-red"},{id:"forest",name:"눈 덮인 숲",css:"design-forest"}],KJ={to:20,from:20,msg:300};function _q(J){let Z=new TextEncoder().encode(JSON.stringify(J)),Q="";return Z.forEach(($)=>Q+=String.fromCharCode($)),btoa(Q).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function pZ(J){try{let Z=J.replace(/-/g,"+").replace(/_/g,"/"),Q=atob(Z+"=".repeat((4-Z.length%4)%4)),$=Uint8Array.from(Q,(X)=>X.charCodeAt(0)),W=JSON.parse(new TextDecoder().decode($)),Y=(X,H)=>typeof X==="string"?X.slice(0,H):"",K={to:Y(W.to,KJ.to),from:Y(W.from,KJ.from),msg:Y(W.msg,KJ.msg),d:Y(W.d,10)};if(!t9.some((X)=>X.id===K.d))K.d="night";return K.msg?K:null}catch{return null}}function IW(J){return`${location.href.split("#")[0]}#card=${_q(J)}`}function HJ(J,Z){let Q=s8("cardView"),$=s8("card3d");$.classList.remove("open");let W=t9.find((Y)=>Y.id===J.d)||t9[0];s8("ccFront").className=`cc-front ${W.css}`,s8("ciTo").textContent=J.to?`${J.to}에게`:"",s8("ciMsg").textContent=J.msg,s8("ciFrom").textContent=J.from?`— ${J.from}`:"",Q.hidden=!1,$.onclick=()=>$.classList.toggle("open"),setTimeout(()=>$.classList.add("open"),900),s8("cardEnter").onclick=()=>{Q.hidden=!0,Z?.()}}var qJ=KJ,D5={get(J,Z){try{let Q=localStorage.getItem("snowglow."+J);return Q==null?Z:JSON.parse(Q)}catch{return Z}},set(J,Z){try{localStorage.setItem("snowglow."+J,JSON.stringify(Z))}catch{}}};var T8=(J)=>document.getElementById(J),gZ=()=>new Promise((J)=>requestAnimationFrame(()=>J())),e9=(J)=>T8("loadBar").style.width=`${Math.round(J*100)}%`,TW=location.hash.startsWith("#card=")?pZ(location.hash.slice(6)):null;if(TW)HJ(TW);addEventListener("hashchange",()=>{let J=location.hash.startsWith("#card=")?pZ(location.hash.slice(6)):null;if(J)K9(),HJ(J)});var G9=matchMedia("(pointer: coarse)").matches,e8=D5.get("lowQuality",G9),P6=T8("scene"),J5=new qZ({canvas:P6,antialias:!1,powerPreference:"high-performance"});J5.setPixelRatio(Math.min(devicePixelRatio,e8?1.25:2));J5.setSize(innerWidth,innerHeight);J5.toneMapping=m7;J5.toneMappingExposure=1.05;J5.shadowMap.enabled=!0;J5.shadowMap.type=H$;var k5=new p9;k5.fog=new s7(new P0().setRGB(0.1,0.09,0.21,O$),0.0042);var Lq=new j9(J5);k5.environment=Lq.fromScene(new TZ,0.04).texture;k5.environmentIntensity=0.18;var u8=new d8(55,innerWidth/innerHeight,0.1,3000);u8.position.set(0,30,70);var Cq=new b8(1,1,{type:e5,samples:e8?0:4}),A6=new AZ(J5,Cq);A6.addPass(new wZ(k5,u8));var yW=new _6(new o(innerWidth,innerHeight),0.85,0.55,0.95);A6.addPass(yW);var xW=new n9({uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      c.rgb *= mix(1.0, 0.55, smoothstep(0.25, 0.85, dot(d, d) * 2.2));
      c.rgb = mix(c.rgb, c.rgb * vec3(1.02, 1.0, 1.06), 0.5);
      c.rgb += (h(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = c;
    }`});A6.addPass(xW);A6.addPass(new IZ);function dZ(){let J=Math.min(devicePixelRatio,e8?1.25:2);J5.setPixelRatio(J),J5.setSize(innerWidth,innerHeight),A6.setPixelRatio(J),A6.setSize(innerWidth,innerHeight),u8.aspect=innerWidth/innerHeight,u8.fov=innerWidth<innerHeight?68:55,u8.updateProjectionMatrix()}addEventListener("resize",dZ);dZ();var O5=AW(),X5,mZ,l5,p0={pos:new w(2,0,12),vel:new w,vy:0,grounded:!0,facing:Math.PI,stepDist:0},z8={yaw:0.15,pitch:0.3,dist:G9?11:9.5,target:new w},X9,cZ=[],kq={봉구리:"rudolph",라비나:"snowqueen"},uZ=["루루","토리","모카","보리","하루","솜이","별이","단비","콩이","누리","도토","라온","봉구리","라비나"];async function Pq(){e9(0.05);try{await Promise.race([Promise.all([document.fonts.load("64px Jua"),document.fonts.load('16px "Gowun Dodum"')]),new Promise((W)=>setTimeout(W,2500))])}catch{}e9(0.15),await gZ(),X5=RW(k5,{lowQuality:e8}),e9(0.55),await gZ(),mZ=MW(e8?4000:12000),k5.add(mZ.points),l5=CW(k5,O5);let J=D5.get("wishes",[]);l5.restoreLanterns(Math.min(40,14+J.length));let Z=D5.get("look",{outfit:0,skin:0});X9=WJ(X6[Z.outfit]||X6[0],m5[Z.skin]||m5[0]),k5.add(X9);let Q=g5(77);for(let W=0;W<uZ.length;W++){let Y=kq[uZ[W]],K=Y?_W(Y,m5[0]):WJ(X6[W%X6.length],m5[W%m5.length]),X=Q()*Math.PI*2,H=9+Q()*12;K.position.set(Math.cos(X)*H,0,Math.sin(X)*H);let q=s9(`${Y?"✨ ":""}요정 ${uZ[W]}`,{scale:0.6,accent:Y?"#ffd36b":"rgba(255,255,255,0.35)"});q.position.y=2.75,K.add(q),k5.add(K),cZ.push({elf:K,tag:q,target:K.position.clone(),wait:Q()*4,speed:1.3+Q()*0.8})}e9(0.7),await gZ();try{await J5.compileAsync(k5,u8)}catch{}e9(1);let $=T8("enterBtn");$.disabled=!1,$.textContent="마을 입장하기",J5.setAnimationLoop(hq)}var t8=new Set,K5={x:0,y:0,id:null},J7=!1,k6=0,Aq=(J)=>/^(INPUT|TEXTAREA)$/.test(J.target.tagName);addEventListener("keydown",(J)=>{if(Aq(J)||!J7)return;if(XJ()){if(J.code==="Escape")K9();return}if(t8.add(J.code),J.code==="Space")J.preventDefault(),uW();if(J.code==="KeyE"||J.code==="Enter")mW();if(J.code==="KeyM")dW()});addEventListener("keyup",(J)=>t8.delete(J.code));addEventListener("blur",()=>t8.clear());var P5=null;P6.addEventListener("pointerdown",(J)=>{if(P5)return;P5={id:J.pointerId,x:J.clientX,y:J.clientY},P6.setPointerCapture(J.pointerId)});P6.addEventListener("pointermove",(J)=>{if(!P5||P5.id!==J.pointerId)return;let Z=G9?0.008:0.005;z8.yaw-=(J.clientX-P5.x)*Z,z8.pitch=l7.clamp(z8.pitch+(J.clientY-P5.y)*Z,0.05,1.25),P5.x=J.clientX,P5.y=J.clientY});var hW=(J)=>{if(P5?.id===J.pointerId)P5=null};P6.addEventListener("pointerup",hW);P6.addEventListener("pointercancel",hW);P6.addEventListener("wheel",(J)=>{z8.dist=l7.clamp(z8.dist+J.deltaY*0.01,4,24)},{passive:!0});var q9=T8("joystick"),bW=T8("joyKnob");function pW(J){let Z=q9.getBoundingClientRect(),Q=J.clientX-(Z.left+Z.width/2),$=J.clientY-(Z.top+Z.height/2),W=Z.width*0.38,Y=Math.hypot(Q,$);if(Y>W)Q*=W/Y,$*=W/Y;bW.style.transform=`translate(${Q}px, ${$}px)`,K5.x=Q/W,K5.y=$/W}q9.addEventListener("pointerdown",(J)=>{K5.id=J.pointerId,q9.setPointerCapture(J.pointerId),pW(J)});q9.addEventListener("pointermove",(J)=>{if(K5.id===J.pointerId)pW(J)});var gW=(J)=>{if(K5.id!==J.pointerId)return;K5.id=null,K5.x=K5.y=0,bW.style.transform=""};q9.addEventListener("pointerup",gW);q9.addEventListener("pointercancel",gW);T8("jumpBtn").addEventListener("pointerdown",(J)=>{J.preventDefault(),uW()});function uW(){if(!p0.grounded)return;p0.vy=7.2,p0.grounded=!1,O5.jump()}var UJ=null,GJ=T8("actionBtn");GJ.addEventListener("click",mW);function wq(J){if(J===UJ)return;if(UJ=J,!J){GJ.hidden=!0;return}GJ.replaceChildren(...G9?[]:[x0("kbd",{text:"E"})],J.label),GJ.hidden=!1}var VJ=0,Iq=["반짝반짝 컬러","따뜻한 물결","무지개","빨강·초록 깜빡이","눈꽃 반짝임"];function mW(){if(!UJ||XJ())return;switch(O5.chime(),UJ.id){case"card":return Tq();case"letter":return Sq();case"wish":return vq();case"mirror":return lW();case"tree":{let J=X5.cycleTree();return g8(`\uD83C\uDF84 트리 불빛: ${Iq[J]}`)}case"fireworks":{if(VJ>0)return g8("불꽃을 준비하고 있어요. 잠시 후 다시 눌러 주세요!");return VJ=8,l5.fireworksShow(new w(0,0,0)),g8("\uD83C\uDF86 하늘을 올려다보세요!")}case"sleigh":{if(X5.ringBell(),l5.callSleigh())g8("\uD83D\uDEF7 딸랑딸랑~ 산타 썰매가 마을 위를 날아요!",3500);else g8("산타가 이미 하늘을 날고 있어요!");return}}}function H9(J,Z){return x0("label",{class:"field"},x0("span",{text:J}),Z)}function Tq(){let J="night",Z=x0("input",{maxlength:qJ.to,placeholder:"예) 엄마, 지민이"}),Q=x0("input",{maxlength:qJ.from,placeholder:"보내는 사람"}),$=x0("textarea",{rows:5,maxlength:qJ.msg,placeholder:"메리 크리스마스! 올해도 고마웠어요."}),W=x0("div",{class:"designs"});t9.forEach((q)=>{let G=x0("button",{type:"button",class:`${q.css}${q.id===J?" sel":""}`,text:q.name,style:"position:relative;overflow:hidden"});G.addEventListener("click",()=>{J=q.id,W.querySelectorAll("button").forEach((V)=>V.classList.toggle("sel",V===G))}),W.append(G)});let Y=x0("div"),K=()=>({to:Z.value.trim(),from:Q.value.trim(),msg:$.value.trim(),d:J}),X=x0("button",{class:"btn-ghost",type:"button",text:"미리보기"});X.addEventListener("click",()=>{let q=K();if(!q.msg)return g8("카드에 쓸 말을 적어 주세요");K9(),HJ(q)});let H=x0("button",{class:"btn-primary",type:"button",text:"카드 링크 만들기"});H.addEventListener("click",async()=>{let q=K();if(!q.msg)return g8("카드에 쓸 말을 적어 주세요");let G=IW(q),V=x0("button",{class:"btn-primary",type:"button",text:"링크 복사"});V.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(G),g8("링크를 복사했어요. 친구에게 보내 보세요!")}catch{g8("복사가 막혀 있어요. 아래 링크를 직접 복사해 주세요")}});let U=navigator.share?x0("button",{class:"btn-ghost",type:"button",text:"공유하기"}):null;U?.addEventListener("click",()=>navigator.share({title:"크리스마스 카드가 도착했어요",url:G}).catch(()=>{})),Y.replaceChildren(x0("div",{class:"share-box",text:G}),x0("div",{class:"row end"},U,V));let F=X5.hotspots.find((N)=>N.id==="card").pos;l5.sendLetter(F.clone().setY(2),F.clone().setY(40).multiplyScalar(1.2)),O5.magic()}),Y9(x0("h2",{text:"\uD83D\uDC8C 크리스마스 카드"}),x0("p",{class:"lead",text:"카드를 쓰면 링크가 만들어져요. 받은 사람이 링크를 열면 카드가 입체로 펼쳐져요. 내용은 링크 안에만 담기고 서버에 저장되지 않아요."}),x0("div",{class:"row"},H9("받는 사람",Z),H9("보내는 사람",Q)),H9("메시지",$),x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"카드 디자인"}),W,x0("div",{class:"row end"},X,H),Y),Z.parentElement.style.flex=Q.parentElement.style.flex="1"}var SW=[(J)=>`${J}, 편지 정말 잘 받았단다! 올해 착하게 지낸 거 산타는 다 알고 있지. 크리스마스 밤에 루돌프와 함께 꼭 들를게. 호호호!`,(J)=>`사랑하는 ${J}에게. 네 편지를 읽고 요정들이 모두 박수를 쳤단다. 따뜻한 코코아 마시면서 기다려 주렴. 메리 크리스마스!`,(J)=>`${J}의 소원을 선물 목록 맨 위에 적어 두었어. 루돌프 코가 반짝이는 밤, 하늘을 한번 올려다보렴!`,(J)=>`고마워요 ${J}! 북극은 오늘도 눈이 펑펑 온단다. 네가 보낸 따뜻한 마음 덕분에 썰매가 더 빨리 날 것 같구나.`];function Sq(){let J=x0("input",{maxlength:20,placeholder:"이름"}),Z=x0("textarea",{rows:6,maxlength:400,placeholder:"산타 할아버지, 저는 올해…"}),Q=x0("div"),$=x0("button",{class:"btn-primary",type:"button",text:"북극으로 보내기"});$.addEventListener("click",()=>{if(!Z.value.trim())return g8("편지 내용을 적어 주세요");$.disabled=!0;let W=X5.hotspots.find((Y)=>Y.id==="letter").pos;l5.sendLetter(W.clone().setY(1.6),X5.moonDir.clone().multiplyScalar(160).setY(70)),O5.magic(),D5.set("letters",D5.get("letters",0)+1),Q.replaceChildren(x0("p",{class:"lead",text:"✉️ 편지가 북극으로 날아가는 중…"})),setTimeout(()=>{let Y=J.value.trim()||"친구",K=SW[Math.floor(Math.random()*SW.length)](Y);Q.replaceChildren(x0("div",{class:"reply"},x0("b",{text:"\uD83C\uDF85 산타의 답장"}),x0("br"),K)),O5.chime()},3800)}),Y9(x0("h2",{text:"✉️ 산타에게 편지"}),x0("p",{class:"lead",text:"갖고 싶은 선물이나 올해 있었던 일을 적어 보세요. 산타가 답장을 보내 줄 거예요."}),H9("이름",J),H9("편지",Z),x0("div",{class:"row end"},$),Q)}function vq(){let J=D5.get("wishes",[]),Z=x0("input",{maxlength:60,placeholder:"예) 가족 모두 건강하게"}),Q=x0("ul",{class:"wish-list"}),$=()=>Q.replaceChildren(...J.slice(-6).reverse().map((K)=>x0("li",{text:`\uD83C\uDFEE ${K}`})));$();let W=x0("button",{class:"btn-primary",type:"button",text:"소원 등 날리기"}),Y=()=>{let K=Z.value.trim();if(!K)return g8("소원을 적어 주세요");J.push(K),D5.set("wishes",J.slice(-30)),Z.value="",$();let X=X5.hotspots.find((H)=>H.id==="wish").pos;l5.launchLantern(X),O5.magic(),g8("\uD83C\uDFEE 소원 등이 하늘로 올라가요")};W.addEventListener("click",Y),Z.addEventListener("keydown",(K)=>{if(K.key==="Enter")Y()}),Y9(x0("h2",{text:"\uD83C\uDFEE 소원 빌기"}),x0("p",{class:"lead",text:"소원을 적으면 등불이 되어 밤하늘로 올라가요. 내가 날린 등은 다음에 와도 하늘에 떠 있어요."}),H9("나의 소원",Z),x0("div",{class:"row end"},W),J.length?x0("p",{class:"lead",style:"margin:16px 0 0",text:"내가 빈 소원"}):null,Q)}function lW(){let J=D5.get("look",{outfit:0,skin:0}),Z=()=>{BW(X9,X6[J.outfit],m5[J.skin]),D5.set("look",J)},Q=x0("div",{class:"swatches"});X6.forEach((W,Y)=>{let K=x0("button",{type:"button",title:W.name,style:`background:linear-gradient(135deg, ${W.hat} 0 45%, ${W.body} 45%)`});if(Y===J.outfit)K.classList.add("sel");K.addEventListener("click",()=>{J.outfit=Y,Q.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),Q.append(K)});let $=x0("div",{class:"swatches"});m5.forEach((W,Y)=>{let K=x0("button",{type:"button",style:`background:${W}`});if(Y===J.skin)K.classList.add("sel");K.addEventListener("click",()=>{J.skin=Y,$.querySelectorAll("button").forEach((X)=>X.classList.toggle("sel",X===K)),Z()}),$.append(K)}),Y9(x0("h2",{text:"\uD83E\uDDDD 요정 꾸미기"}),x0("p",{class:"lead",text:"옷과 피부색을 고르면 바로 바뀌어요."}),x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"옷"}),Q,x0("span",{style:"display:block;font-size:13px;color:var(--muted);margin-bottom:6px",text:"피부"}),$)}function jq(){let J=G9?[["이동","왼쪽 조이스틱"],["시점","화면 드래그"],["점프","점프 버튼"],["상호작용","노란 버튼"]]:[["이동","WASD / 방향키 (Shift 달리기)"],["시점","마우스 드래그 · 휠 확대"],["점프","Space"],["상호작용","E / Enter"],["음악","M"]];Y9(x0("h2",{text:"❓ 마을 안내"}),x0("div",{class:"help-grid"},...J.flatMap(([Z,Q])=>[x0("b",{text:Z}),x0("span",{text:Q})])),x0("p",{class:"lead",style:"margin-top:16px",text:"광장 곳곳의 빛나는 표지판으로 가면 카드 쓰기, 산타에게 편지, 소원 등, 불꽃놀이, 산타 썰매, 트리 불빛 바꾸기를 할 수 있어요."}))}function dW(){let J=O5.toggleMusic();T8("btnMusic").classList.toggle("off",!J),g8(J?"\uD83C\uDFB5 음악 켜짐":"\uD83D\uDD07 음악 꺼짐",1200)}T8("btnMusic").addEventListener("click",dW);T8("btnElf").addEventListener("click",lW);T8("btnHelp").addEventListener("click",jq);T8("btnQuality").addEventListener("click",()=>{e8=!e8,D5.set("lowQuality",e8),X5.setShadowQuality(e8),dZ(),yW.strength=e8?0.7:0.85,T8("btnQuality").classList.toggle("off",e8),g8(e8?"그래픽: 가볍게 (빠름)":"그래픽: 최고 품질",1500)});T8("btnQuality").classList.toggle("off",e8);T8("enterBtn").addEventListener("click",()=>{O5.init(),J7=!0,k6=1,T8("splash").classList.add("fade"),T8("hud").hidden=!1,setTimeout(()=>T8("splash").hidden=!0,1000),setTimeout(()=>g8(G9?"조이스틱으로 걸어서 빛나는 표지판을 찾아가 보세요":"WASD로 걸어서 빛나는 표지판을 찾아가 보세요",4200),2600)});var N5=new w,vW=new w,jW=new w,fW=new c9;function cW(J,Z){for(let $ of X5.colliders){let W=J.x-$.x,Y=J.z-$.z,K=$.r+Z,X=W*W+Y*Y;if(X<K*K&&X>0.00000001){let H=Math.sqrt(X);J.x=$.x+W/H*K,J.z=$.z+Y/H*K}}let Q=Math.hypot(J.x,J.z);if(Q>140)J.multiplyScalar(140/Q)}function lZ(J,Z,Q){let $=(Z-J+Math.PI)%(Math.PI*2)-Math.PI;if($<-Math.PI)$+=Math.PI*2;return J+$*Q}function fq(J){let Z=0,Q=0;if(J7&&!XJ()){if(t8.has("KeyW")||t8.has("ArrowUp"))Q+=1;if(t8.has("KeyS")||t8.has("ArrowDown"))Q-=1;if(t8.has("KeyA")||t8.has("ArrowLeft"))Z-=1;if(t8.has("KeyD")||t8.has("ArrowRight"))Z+=1;Z+=K5.x,Q-=K5.y}let $=Math.hypot(Z,Q);if($>1)Z/=$,Q/=$;vW.set(-Math.sin(z8.yaw),0,-Math.cos(z8.yaw)),jW.set(Math.cos(z8.yaw),0,-Math.sin(z8.yaw));let W=t8.has("ShiftLeft")||t8.has("ShiftRight")||Math.hypot(K5.x,K5.y)>0.95,Y=W?9:5.2;N5.copy(vW).multiplyScalar(Q).addScaledVector(jW,Z).multiplyScalar(Y);let K=1-Math.exp(-J*(p0.grounded?12:3));p0.vel.x+=(N5.x-p0.vel.x)*K,p0.vel.z+=(N5.z-p0.vel.z)*K;let X=p0.pos.clone();p0.pos.x+=p0.vel.x*J,p0.pos.z+=p0.vel.z*J,cW(p0.pos,0.45);let H=p5(p0.pos.x,p0.pos.z);if(p0.vy-=22*J,p0.pos.y+=p0.vy*J,p0.pos.y<=H){if(!p0.grounded&&p0.vy<-4)O5.step();p0.pos.y=H,p0.vy=0,p0.grounded=!0}let q=Math.hypot(p0.vel.x,p0.vel.z);if(q>0.3)p0.facing=lZ(p0.facing,Math.atan2(p0.vel.x,p0.vel.z),1-Math.exp(-J*12));if(X9.position.copy(p0.pos),X9.rotation.y=p0.facing,r9(X9,J,Math.min(1,q/5.2),!p0.grounded),p0.grounded){if(p0.stepDist+=X.distanceTo(p0.pos),p0.stepDist>(W?1.6:1.1))p0.stepDist=0,O5.step()}let G=null,V=1/0;for(let U of X5.hotspots){let F=Math.hypot(p0.pos.x-U.pos.x,p0.pos.z-U.pos.z),N=U.ring?F-U.ring:F;if(F<U.radius&&N<V)G=U,V=N}wq(J7?G:null)}function yq(J,Z){for(let Q of cZ){let $=Q.elf,W=$.position.distanceTo(u8.position);if(Q.tag.material.opacity=l7.clamp(Math.min((16-W)/5,(W-3)/2),0,1),Q.tag.visible=Q.tag.material.opacity>0,$.position.distanceTo(p0.pos)<3.5){$.rotation.y=lZ($.rotation.y,Math.atan2(p0.pos.x-$.position.x,p0.pos.z-$.position.z),1-Math.exp(-J*6)),r9($,J,0,!1,1);continue}if(Q.wait>0){if(Q.wait-=J,r9($,J,0),Q.wait<=0){let X=Math.random()*Math.PI*2,H=8+Math.random()*14;Q.target.set(Math.cos(X)*H,0,Math.sin(X)*H)}continue}N5.subVectors(Q.target,$.position).setY(0);let K=N5.length();if(K<0.4){Q.wait=2+Math.random()*5;continue}N5.multiplyScalar(Q.speed/K),$.position.addScaledVector(N5,J),cW($.position,0.4),$.rotation.y=lZ($.rotation.y,Math.atan2(N5.x,N5.z),1-Math.exp(-J*8)),r9($,J,Q.speed/5.2)}}var nW=new w(26,34,62),C6=new w;function xq(J){z8.target.lerp(N5.set(p0.pos.x,p0.pos.y+1.5,p0.pos.z),1-Math.exp(-J*10));let Z=Math.cos(z8.pitch);C6.set(z8.target.x+Math.sin(z8.yaw)*Z*z8.dist,z8.target.y+Math.sin(z8.pitch)*z8.dist,z8.target.z+Math.cos(z8.yaw)*Z*z8.dist);let Q=p5(C6.x,C6.z)+0.6;if(C6.y<Q)C6.y=Q;if(k6>0){k6=Math.max(0,k6-J/3.2);let $=k6*k6*(3-2*k6);u8.position.lerpVectors(C6,nW,$),u8.lookAt(N5.lerpVectors(z8.target,new w(0,8,0),$));return}u8.position.lerp(C6,1-Math.exp(-J*10)),u8.lookAt(z8.target)}function hq(){let J=Math.min(0.05,fW.getDelta()),Z=fW.elapsedTime;if(VJ>0)VJ-=J;if(fq(J),yq(J,Z),J7)xq(J);else{let Q=Z*0.05;u8.position.set(Math.sin(Q)*62,30,Math.cos(Q)*62),u8.lookAt(0,7,0),nW.copy(u8.position)}X5.update(Z,J,u8),l5.update(J,Z),mZ.update(Z,u8.position,J5.getPixelRatio()),xW.uniforms.uTime.value=Z%100,A6.render(J)}if(new URLSearchParams(location.search).has("debug"))window.__game={player:p0,cam:z8,npcs:cZ,get effects(){return l5},get world(){return X5}};Pq().catch((J)=>{console.error(J),T8("enterBtn").textContent="3D를 불러오지 못했어요 (WebGL 확인)"});})();
