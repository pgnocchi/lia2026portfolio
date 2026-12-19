import{c as Ma,N as yt,S as tn,C as ze,R as xa,V as dt,w as jn,M as Dt,F as Br,W as Ai,a as qt,b as rt,L as kt,H as Pn,U as Yt,D as St,B as Et,d as nn,e as Ge,f as mt,p as Aa,E as Ra,g as nt,P as un,A as ba,h as Nn,i as wt,j as Rn,k as ui,l as pn,m as hn,n as Hr,o as Ca,q as Zt,r as bn,s as La,t as wa,u as sn,O as Pa,v as Da,x as Ua,y as Ia,z as ya,G as Na,I as Oa,J as Fa,K as Ba,Q as Ha,T as Ga,X as Va,Y as ka,Z as za,_ as Wa,$ as Gr,a0 as Vr,a1 as Cn,a2 as Tn,a3 as Pt,a4 as ln,a5 as kr,a6 as Wt,a7 as Xa,a8 as Ka,a9 as qa,aa as Ya,ab as zr,ac as $a,ad as ja,ae as Za,af as Qa,ag as ke,ah as Ja,ai as eo,aj as to,ak as Ut,al as di,am as Xt,an as At,ao as Wr,ap as Kt,aq as Ct,ar as Ln,as as Xr,at as Kr,au as qr,av as pi,aw as no,ax as io,ay as ro,az as ao,aA as Yr,aB as zt,aC as oo,aD as so,aE as co,aF as $r,aG as lo,aH as jr,aI as Zr,aJ as On,aK as Fn,aL as Bn,aM as Hn,aN as Qe,aO as Ri,aP as bi,aQ as Ci,aR as Li,aS as wi,aT as Pi,aU as Di,aV as Ui,aW as Ii,aX as yi,aY as Ni,aZ as Oi,a_ as Fi,a$ as Bi,b0 as Hi,b1 as Gi,b2 as Vi,b3 as ki,b4 as zi,b5 as Wi,b6 as Xi,b7 as Ki,b8 as qi,b9 as Yi,ba as $i,bb as ji,bc as Zi,bd as Qi,be as Zn,bf as Qn,bg as Jn,bh as ei,bi as ti,bj as ni,bk as ii,bl as fo,bm as Ji,bn as uo,bo as Mn,bp as po,bq as er,br as tr,bs as nr,bt as ri,bu as ai,bv as ho,bw as Qr,bx as mo,by as Dn,bz as _o,bA as go,bB as Jr,bC as ea,bD as ir,bE as ta,bF as rr,bG as na,bH as mn,bI as rn,bJ as hi,bK as Qt,bL as vo,bM as Eo,bN as So,bO as ar,bP as ut,bQ as To,bR as Mo,bS as xo,bT as Ao,bU as Ro,bV as bo,bW as Co,bX as Lo,bY as wo,bZ as Po,b_ as Do,b$ as oi,c0 as Uo,c1 as Io,c2 as yo,c3 as No,c4 as Oo,c5 as Fo,c6 as Bo,c7 as si,c8 as ia,c9 as Ho,ca as dn,cb as ra,cc as Rt,cd as Go,ce as Vo,cf as ko,cg as zo,ch as aa,ci as Wo,cj as oa,ck as Xo,cl as Ko,cm as qo,cn as Yo,co as Gn,cp as $o,cq as sa,cr as jo,cs as Zo,ct as Qo,cu as Jo,cv as es,cw as ts,cx as xn,cy as Lt,cz as ns,cA as is,cB as rs,cC as as,cD as ca,cE as os,cF as or,cG as sr,cH as cr,cI as ss,cJ as mi,cK as cs,cL as ls}from"./three-core-9V5erzeH.js";const fs=""+new URL("burger-CR6XqsgX.glb",import.meta.url).href,us=""+new URL("cone-B5OqN4Gj.glb",import.meta.url).href,ds=""+new URL("cupcake-C_x83hD6.glb",import.meta.url).href,ps=""+new URL("headphones-DwFQNWHS.glb",import.meta.url).href,hs=""+new URL("milk-C0FVHfkz.glb",import.meta.url).href,ms=""+new URL("onigiri-B18g2ZPS.glb",import.meta.url).href,_s=""+new URL("pen-cX3-QxU7.glb",import.meta.url).href,gs=""+new URL("tablet-BxD_Gqa9.glb",import.meta.url).href,vs=""+new URL("waveblocker-Cjplxr2S.glb",import.meta.url).href;/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function la(){let e=null,n=!1,t=null,i=null;function a(r,o){t(r,o),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Es(e){const n=new WeakMap;function t(s,l){const u=s.array,m=s.usage,p=u.byteLength,v=e.createBuffer();e.bindBuffer(l,v),e.bufferData(l,u,m),s.onUploadCallback();let S;if(u instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)S=e.HALF_FLOAT;else if(u instanceof Uint16Array)s.isFloat16BufferAttribute?S=e.HALF_FLOAT:S=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)S=e.SHORT;else if(u instanceof Uint32Array)S=e.UNSIGNED_INT;else if(u instanceof Int32Array)S=e.INT;else if(u instanceof Int8Array)S=e.BYTE;else if(u instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:v,type:S,bytesPerElement:u.BYTES_PER_ELEMENT,version:s.version,size:p}}function i(s,l,u){const m=l.array,p=l.updateRanges;if(e.bindBuffer(u,s),p.length===0)e.bufferSubData(u,0,m);else{p.sort((S,L)=>S.start-L.start);let v=0;for(let S=1;S<p.length;S++){const L=p[v],A=p[S];A.start<=L.start+L.count+1?L.count=Math.max(L.count,A.start+A.count-L.start):(++v,p[v]=A)}p.length=v+1;for(let S=0,L=p.length;S<L;S++){const A=p[S];e.bufferSubData(u,A.start*m.BYTES_PER_ELEMENT,m,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const m=n.get(s);(!m||m.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const u=n.get(s);if(u===void 0)n.set(s,t(s,l));else if(u.version<s.version){if(u.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,s,l),u.version=s.version}}return{get:a,remove:r,update:o}}var Ss=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ts=`#ifdef USE_ALPHAHASH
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
#endif`,Ms=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,As=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bs=`#ifdef USE_AOMAP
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
#endif`,Cs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ls=`#ifdef USE_BATCHING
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
#endif`,ws=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ps=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ds=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Us=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Is=`#ifdef USE_IRIDESCENCE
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
#endif`,ys=`#ifdef USE_BUMPMAP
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
#endif`,Ns=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Os=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hs=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ks=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zs=`#define PI 3.141592653589793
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
} // validated`,Ws=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xs=`vec3 transformedNormal = objectNormal;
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
#endif`,Ks=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ys=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$s=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,js="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qs=`#ifdef USE_ENVMAP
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
#endif`,Js=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ec=`#ifdef USE_ENVMAP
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
#endif`,tc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nc=`#ifdef USE_ENVMAP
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
#endif`,ic=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ac=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sc=`#ifdef USE_GRADIENTMAP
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
}`,cc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uc=`uniform bool receiveShadow;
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
#endif`,dc=`#ifdef USE_ENVMAP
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
#endif`,pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gc=`PhysicalMaterial material;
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
#endif`,vc=`struct PhysicalMaterial {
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
}`,Ec=`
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
#endif`,Sc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ac=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wc=`#if defined( USE_POINTS_UV )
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
#endif`,Pc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ic=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nc=`#ifdef USE_MORPHTARGETS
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
#endif`,Oc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kc=`#ifdef USE_NORMALMAP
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
#endif`,zc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$c=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,el=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,il=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rl=`float getShadowMask() {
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
}`,al=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ol=`#ifdef USE_SKINNING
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
#endif`,sl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cl=`#ifdef USE_SKINNING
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
#endif`,ll=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ul=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pl=`#ifdef USE_TRANSMISSION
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
#endif`,hl=`#ifdef USE_TRANSMISSION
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
#endif`,ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_l=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const El=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sl=`uniform sampler2D t2D;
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
}`,Tl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ml=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Al=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rl=`#include <common>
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
}`,bl=`#if DEPTH_PACKING == 3200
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
}`,Cl=`#define DISTANCE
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
}`,Ll=`#define DISTANCE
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
}`,wl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`uniform float scale;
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
}`,Ul=`uniform vec3 diffuse;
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
}`,Il=`#include <common>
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
}`,yl=`uniform vec3 diffuse;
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
}`,Nl=`#define LAMBERT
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
}`,Ol=`#define LAMBERT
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
}`,Fl=`#define MATCAP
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
}`,Bl=`#define MATCAP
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
}`,Hl=`#define NORMAL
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
}`,Gl=`#define NORMAL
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
}`,Vl=`#define PHONG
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
}`,kl=`#define PHONG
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
}`,zl=`#define STANDARD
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
}`,Wl=`#define STANDARD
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
}`,Xl=`#define TOON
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
}`,Kl=`#define TOON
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
}`,ql=`uniform float size;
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
}`,Yl=`uniform vec3 diffuse;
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
}`,$l=`#include <common>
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
}`,jl=`uniform vec3 color;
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
}`,Zl=`uniform float rotation;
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
}`,Ql=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Ss,alphahash_pars_fragment:Ts,alphamap_fragment:Ms,alphamap_pars_fragment:xs,alphatest_fragment:As,alphatest_pars_fragment:Rs,aomap_fragment:bs,aomap_pars_fragment:Cs,batching_pars_vertex:Ls,batching_vertex:ws,begin_vertex:Ps,beginnormal_vertex:Ds,bsdfs:Us,iridescence_fragment:Is,bumpmap_pars_fragment:ys,clipping_planes_fragment:Ns,clipping_planes_pars_fragment:Os,clipping_planes_pars_vertex:Fs,clipping_planes_vertex:Bs,color_fragment:Hs,color_pars_fragment:Gs,color_pars_vertex:Vs,color_vertex:ks,common:zs,cube_uv_reflection_fragment:Ws,defaultnormal_vertex:Xs,displacementmap_pars_vertex:Ks,displacementmap_vertex:qs,emissivemap_fragment:Ys,emissivemap_pars_fragment:$s,colorspace_fragment:js,colorspace_pars_fragment:Zs,envmap_fragment:Qs,envmap_common_pars_fragment:Js,envmap_pars_fragment:ec,envmap_pars_vertex:tc,envmap_physical_pars_fragment:dc,envmap_vertex:nc,fog_vertex:ic,fog_pars_vertex:rc,fog_fragment:ac,fog_pars_fragment:oc,gradientmap_pars_fragment:sc,lightmap_pars_fragment:cc,lights_lambert_fragment:lc,lights_lambert_pars_fragment:fc,lights_pars_begin:uc,lights_toon_fragment:pc,lights_toon_pars_fragment:hc,lights_phong_fragment:mc,lights_phong_pars_fragment:_c,lights_physical_fragment:gc,lights_physical_pars_fragment:vc,lights_fragment_begin:Ec,lights_fragment_maps:Sc,lights_fragment_end:Tc,logdepthbuf_fragment:Mc,logdepthbuf_pars_fragment:xc,logdepthbuf_pars_vertex:Ac,logdepthbuf_vertex:Rc,map_fragment:bc,map_pars_fragment:Cc,map_particle_fragment:Lc,map_particle_pars_fragment:wc,metalnessmap_fragment:Pc,metalnessmap_pars_fragment:Dc,morphinstance_vertex:Uc,morphcolor_vertex:Ic,morphnormal_vertex:yc,morphtarget_pars_vertex:Nc,morphtarget_vertex:Oc,normal_fragment_begin:Fc,normal_fragment_maps:Bc,normal_pars_fragment:Hc,normal_pars_vertex:Gc,normal_vertex:Vc,normalmap_pars_fragment:kc,clearcoat_normal_fragment_begin:zc,clearcoat_normal_fragment_maps:Wc,clearcoat_pars_fragment:Xc,iridescence_pars_fragment:Kc,opaque_fragment:qc,packing:Yc,premultiplied_alpha_fragment:$c,project_vertex:jc,dithering_fragment:Zc,dithering_pars_fragment:Qc,roughnessmap_fragment:Jc,roughnessmap_pars_fragment:el,shadowmap_pars_fragment:tl,shadowmap_pars_vertex:nl,shadowmap_vertex:il,shadowmask_pars_fragment:rl,skinbase_vertex:al,skinning_pars_vertex:ol,skinning_vertex:sl,skinnormal_vertex:cl,specularmap_fragment:ll,specularmap_pars_fragment:fl,tonemapping_fragment:ul,tonemapping_pars_fragment:dl,transmission_fragment:pl,transmission_pars_fragment:hl,uv_pars_fragment:ml,uv_pars_vertex:_l,uv_vertex:gl,worldpos_vertex:vl,background_vert:El,background_frag:Sl,backgroundCube_vert:Tl,backgroundCube_frag:Ml,cube_vert:xl,cube_frag:Al,depth_vert:Rl,depth_frag:bl,distanceRGBA_vert:Cl,distanceRGBA_frag:Ll,equirect_vert:wl,equirect_frag:Pl,linedashed_vert:Dl,linedashed_frag:Ul,meshbasic_vert:Il,meshbasic_frag:yl,meshlambert_vert:Nl,meshlambert_frag:Ol,meshmatcap_vert:Fl,meshmatcap_frag:Bl,meshnormal_vert:Hl,meshnormal_frag:Gl,meshphong_vert:Vl,meshphong_frag:kl,meshphysical_vert:zl,meshphysical_frag:Wl,meshtoon_vert:Xl,meshtoon_frag:Kl,points_vert:ql,points_frag:Yl,shadow_vert:$l,shadow_frag:jl,sprite_vert:Zl,sprite_frag:Ql},re={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},xt={basic:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ze(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:ut([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:ut([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:ut([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:ut([re.common,re.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:ut([re.lights,re.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};xt.physical={uniforms:ut([xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const vn={r:0,b:0,g:0},Ft=new ta,Jl=new Dt;function ef(e,n,t,i,a,r,o){const s=new ze(0);let l=r===!0?0:1,u,m,p=null,v=0,S=null;function L(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?t:n).get(T)),T}function A(R){let T=!1;const U=L(R);U===null?c(s,l):U&&U.isColor&&(c(U,1),T=!0);const w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(R,T){const U=L(T);U&&(U.isCubeTexture||U.mapping===Dn)?(m===void 0&&(m=new At(new ea(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ir(xt.backgroundCube.uniforms),vertexShader:xt.backgroundCube.vertexShader,fragmentShader:xt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(w,N,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Ft.copy(T.backgroundRotation),Ft.x*=-1,Ft.y*=-1,Ft.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ft.y*=-1,Ft.z*=-1),m.material.uniforms.envMap.value=U,m.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Jl.makeRotationFromEuler(Ft)),m.material.toneMapped=rt.getTransfer(U.colorSpace)!==Qe,(p!==U||v!==U.version||S!==e.toneMapping)&&(m.material.needsUpdate=!0,p=U,v=U.version,S=e.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):U&&U.isTexture&&(u===void 0&&(u=new At(new pi(2,2),new Ut({name:"BackgroundMaterial",uniforms:ir(xt.background.uniforms),vertexShader:xt.background.vertexShader,fragmentShader:xt.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=U,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.toneMapped=rt.getTransfer(U.colorSpace)!==Qe,U.matrixAutoUpdate===!0&&U.updateMatrix(),u.material.uniforms.uvTransform.value.copy(U.matrix),(p!==U||v!==U.version||S!==e.toneMapping)&&(u.material.needsUpdate=!0,p=U,v=U.version,S=e.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null))}function c(R,T){R.getRGB(vn,Jr(e)),i.buffers.color.setClear(vn.r,vn.g,vn.b,T,o)}function C(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(R,T=1){s.set(R),l=T,c(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,c(s,l)},render:A,addToRenderList:d,dispose:C}}function tf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=v(null);let r=a,o=!1;function s(_,x,F,V,W){let K=!1;const z=p(V,F,x);r!==z&&(r=z,u(r.object)),K=S(_,V,F,W),K&&L(_,V,F,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,T(_,x,F,V),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function l(){return e.createVertexArray()}function u(_){return e.bindVertexArray(_)}function m(_){return e.deleteVertexArray(_)}function p(_,x,F){const V=F.wireframe===!0;let W=i[_.id];W===void 0&&(W={},i[_.id]=W);let K=W[x.id];K===void 0&&(K={},W[x.id]=K);let z=K[V];return z===void 0&&(z=v(l()),K[V]=z),z}function v(_){const x=[],F=[],V=[];for(let W=0;W<t;W++)x[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:F,attributeDivisors:V,object:_,attributes:{},index:null}}function S(_,x,F,V){const W=r.attributes,K=x.attributes;let z=0;const j=F.getAttributes();for(const G in j)if(j[G].location>=0){const fe=W[G];let pe=K[G];if(pe===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(pe=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(pe=_.instanceColor)),fe===void 0||fe.attribute!==pe||pe&&fe.data!==pe.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function L(_,x,F,V){const W={},K=x.attributes;let z=0;const j=F.getAttributes();for(const G in j)if(j[G].location>=0){let fe=K[G];fe===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(fe=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(fe=_.instanceColor));const pe={};pe.attribute=fe,fe&&fe.data&&(pe.data=fe.data),W[G]=pe,z++}r.attributes=W,r.attributesNum=z,r.index=V}function A(){const _=r.newAttributes;for(let x=0,F=_.length;x<F;x++)_[x]=0}function d(_){c(_,0)}function c(_,x){const F=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;F[_]=1,V[_]===0&&(e.enableVertexAttribArray(_),V[_]=1),W[_]!==x&&(e.vertexAttribDivisor(_,x),W[_]=x)}function C(){const _=r.newAttributes,x=r.enabledAttributes;for(let F=0,V=x.length;F<V;F++)x[F]!==_[F]&&(e.disableVertexAttribArray(F),x[F]=0)}function R(_,x,F,V,W,K,z){z===!0?e.vertexAttribIPointer(_,x,F,W,K):e.vertexAttribPointer(_,x,F,V,W,K)}function T(_,x,F,V){A();const W=V.attributes,K=F.getAttributes(),z=x.defaultAttributeValues;for(const j in K){const G=K[j];if(G.location>=0){let ae=W[j];if(ae===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){const fe=ae.normalized,pe=ae.itemSize,Ne=n.get(ae);if(Ne===void 0)continue;const Ue=Ne.buffer,We=Ne.type,Q=Ne.bytesPerElement,O=We===e.INT||We===e.UNSIGNED_INT||ae.gpuType===Yr;if(ae.isInterleavedBufferAttribute){const k=ae.data,se=k.stride,Ee=ae.offset;if(k.isInstancedInterleavedBuffer){for(let ue=0;ue<G.locationSize;ue++)c(G.location+ue,k.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ue=0;ue<G.locationSize;ue++)d(G.location+ue);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let ue=0;ue<G.locationSize;ue++)R(G.location+ue,pe/G.locationSize,We,fe,se*Q,(Ee+pe/G.locationSize*ue)*Q,O)}else{if(ae.isInstancedBufferAttribute){for(let k=0;k<G.locationSize;k++)c(G.location+k,ae.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let k=0;k<G.locationSize;k++)d(G.location+k);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let k=0;k<G.locationSize;k++)R(G.location+k,pe/G.locationSize,We,fe,pe*Q,pe/G.locationSize*k*Q,O)}}else if(z!==void 0){const fe=z[j];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(G.location,fe);break;case 3:e.vertexAttrib3fv(G.location,fe);break;case 4:e.vertexAttrib4fv(G.location,fe);break;default:e.vertexAttrib1fv(G.location,fe)}}}}C()}function U(){y();for(const _ in i){const x=i[_];for(const F in x){const V=x[F];for(const W in V)m(V[W].object),delete V[W];delete x[F]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const x=i[_.id];for(const F in x){const V=x[F];for(const W in V)m(V[W].object),delete V[W];delete x[F]}delete i[_.id]}function N(_){for(const x in i){const F=i[x];if(F[_.id]===void 0)continue;const V=F[_.id];for(const W in V)m(V[W].object),delete V[W];delete F[_.id]}}function y(){g(),o=!0,r!==a&&(r=a,u(r.object))}function g(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:y,resetDefaultState:g,dispose:U,releaseStatesOfGeometry:w,releaseStatesOfProgram:N,initAttributes:A,enableAttribute:d,disableUnusedAttributes:C}}function nf(e,n,t){let i;function a(u){i=u}function r(u,m){e.drawArrays(i,u,m),t.update(m,i,1)}function o(u,m,p){p!==0&&(e.drawArraysInstanced(i,u,m,p),t.update(m,i,p))}function s(u,m,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,m,0,p);let S=0;for(let L=0;L<p;L++)S+=m[L];t.update(S,i,1)}function l(u,m,p,v){if(p===0)return;const S=n.get("WEBGL_multi_draw");if(S===null)for(let L=0;L<u.length;L++)o(u[L],m[L],v[L]);else{S.multiDrawArraysInstancedWEBGL(i,u,0,m,0,v,0,p);let L=0;for(let A=0;A<p;A++)L+=m[A]*v[A];t.update(L,i,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function rf(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(N){return!(N!==wt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(N){const y=N===Pn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==Yt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==zt&&!y)}function l(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const m=l(u);m!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",m,"instead."),u=m);const p=t.logarithmicDepthBuffer===!0,v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),C=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),R=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=L>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:L,maxTextureSize:A,maxCubemapSize:d,maxAttributes:c,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:U,maxSamples:w}}function af(e){const n=this;let t=null,i=0,a=!1,r=!1;const o=new Qa,s=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,v){const S=p.length!==0||v||i!==0||a;return a=v,i=p.length,S},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,v){t=m(p,v,0)},this.setState=function(p,v,S){const L=p.clippingPlanes,A=p.clipIntersection,d=p.clipShadows,c=e.get(p);if(!a||L===null||L.length===0||r&&!d)r?m(null):u();else{const C=r?0:i,R=C*4;let T=c.clippingState||null;l.value=T,T=m(L,v,R,S);for(let U=0;U!==R;++U)T[U]=t[U];c.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=C}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function m(p,v,S,L){const A=p!==null?p.length:0;let d=null;if(A!==0){if(d=l.value,L!==!0||d===null){const c=S+A*4,C=v.matrixWorldInverse;s.getNormalMatrix(C),(d===null||d.length<c)&&(d=new Float32Array(c));for(let R=0,T=S;R!==A;++R,T+=4)o.copy(p[R]).applyMatrix4(C,s),o.normal.toArray(d,T),d[T+3]=o.constant}l.value=d,l.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,d}}function of(e){let n=new WeakMap;function t(o,s){return s===ri?o.mapping=mn:s===ai&&(o.mapping=rn),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===ri||s===ai)if(n.has(o)){const l=n.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new ho(l.height);return u.fromEquirectangularTexture(e,o),n.set(o,u),o.addEventListener("dispose",a),t(u.texture,o.mapping)}else return null}}return o}function a(o){const s=o.target;s.removeEventListener("dispose",a);const l=n.get(s);l!==void 0&&(n.delete(s),l.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const Jt=4,lr=[.125,.215,.35,.446,.526,.582],Vt=20,Vn=new hi,fr=new ze;let kn=null,zn=0,Wn=0,Xn=!1;const Gt=(1+Math.sqrt(5))/2,jt=1/Gt,ur=[new Ge(-Gt,jt,0),new Ge(Gt,jt,0),new Ge(-jt,0,Gt),new Ge(jt,0,Gt),new Ge(0,Gt,-jt),new Ge(0,Gt,jt),new Ge(-1,1,-1),new Ge(1,1,-1),new Ge(-1,1,1),new Ge(1,1,1)],sf=new Ge;class dr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,a=100,r={}){const{size:o=256,position:s=sf}=r;kn=this._renderer.getRenderTarget(),zn=this._renderer.getActiveCubeFace(),Wn=this._renderer.getActiveMipmapLevel(),Xn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,i,a,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(kn,zn,Wn),this._renderer.xr.enabled=Xn,n.scissorTest=!1,En(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===mn||n.mapping===rn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),kn=this._renderer.getRenderTarget(),zn=this._renderer.getActiveCubeFace(),Wn=this._renderer.getActiveMipmapLevel(),Xn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:Pn,format:wt,colorSpace:mt,depthBuffer:!1},a=pr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pr(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cf(r)),this._blurMaterial=lf(r,n,t)}return a}_compileMaterial(n){const t=new At(this._lodPlanes[0],n);this._renderer.compile(t,Vn)}_sceneToCubeUV(n,t,i,a,r){const l=new un(90,1,t,i),u=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],p=this._renderer,v=p.autoClear,S=p.toneMapping;p.getClearColor(fr),p.toneMapping=yt,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(a),p.clearDepth(),p.setRenderTarget(null));const A=new Qt({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),d=new At(new ea,A);let c=!1;const C=n.background;C?C.isColor&&(A.color.copy(C),n.background=null,c=!0):(A.color.copy(fr),c=!0);for(let R=0;R<6;R++){const T=R%3;T===0?(l.up.set(0,u[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+m[R],r.y,r.z)):T===1?(l.up.set(0,0,u[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+m[R],r.z)):(l.up.set(0,u[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+m[R]));const U=this._cubeSize;En(a,T*U,R>2?U:0,U,U),p.setRenderTarget(a),c&&p.render(d,l),p.render(n,l)}d.geometry.dispose(),d.material.dispose(),p.toneMapping=S,p.autoClear=v,n.background=C}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===mn||n.mapping===rn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=mr()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hr());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=n;const l=this._cubeSize;En(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Vn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=ur[(a-r-1)%ur.length];this._blur(n,r-1,r,o,s)}t.autoClear=i}_blur(n,t,i,a,r){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,a,"latitudinal",r),this._halfBlur(o,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,o,s){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,p=new At(this._lodPlanes[a],u),v=u.uniforms,S=this._sizeLods[i]-1,L=isFinite(r)?Math.PI/(2*S):2*Math.PI/(2*Vt-1),A=r/L,d=isFinite(r)?1+Math.floor(m*A):Vt;d>Vt&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Vt}`);const c=[];let C=0;for(let N=0;N<Vt;++N){const y=N/A,g=Math.exp(-y*y/2);c.push(g),N===0?C+=g:N<d&&(C+=2*g)}for(let N=0;N<c.length;N++)c[N]=c[N]/C;v.envMap.value=n.texture,v.samples.value=d,v.weights.value=c,v.latitudinal.value=o==="latitudinal",s&&(v.poleAxis.value=s);const{_lodMax:R}=this;v.dTheta.value=L,v.mipInt.value=R-i;const T=this._sizeLods[a],U=3*T*(a>R-Jt?a-R+Jt:0),w=4*(this._cubeSize-T);En(t,U,w,3*T,2*T),l.setRenderTarget(t),l.render(p,Vn)}}function cf(e){const n=[],t=[],i=[];let a=e;const r=e-Jt+1+lr.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);t.push(s);let l=1/s;o>e-Jt?l=lr[o-e+Jt-1]:o===0&&(l=0),i.push(l);const u=1/(s-2),m=-u,p=1+u,v=[m,m,p,m,p,p,m,m,p,p,m,p],S=6,L=6,A=3,d=2,c=1,C=new Float32Array(A*L*S),R=new Float32Array(d*L*S),T=new Float32Array(c*L*S);for(let w=0;w<S;w++){const N=w%3*2/3-1,y=w>2?0:-1,g=[N,y,0,N+2/3,y,0,N+2/3,y+1,0,N,y,0,N+2/3,y+1,0,N,y+1,0];C.set(g,A*L*w),R.set(v,d*L*w);const _=[w,w,w,w,w,w];T.set(_,c*L*w)}const U=new di;U.setAttribute("position",new Xt(C,A)),U.setAttribute("uv",new Xt(R,d)),U.setAttribute("faceIndex",new Xt(T,c)),n.push(U),a>Jt&&a--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function pr(e,n,t){const i=new qt(e,n,t);return i.texture.mapping=Dn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function En(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function lf(e,n,t){const i=new Float32Array(Vt),a=new Ge(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Vt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:_i(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function hr(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_i(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function mr(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_i(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function _i(){return`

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
	`}function ff(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const l=s.mapping,u=l===ri||l===ai,m=l===mn||l===rn;if(u||m){let p=n.get(s);const v=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==v)return t===null&&(t=new dr(e)),p=u?t.fromEquirectangular(s,p):t.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,n.set(s,p),p.texture;if(p!==void 0)return p.texture;{const S=s.image;return u&&S&&S.height>0||m&&S&&a(S)?(t===null&&(t=new dr(e)),p=u?t.fromEquirectangular(s):t.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,n.set(s,p),s.addEventListener("dispose",r),p.texture):null}}}return s}function a(s){let l=0;const u=6;for(let m=0;m<u;m++)s[m]!==void 0&&l++;return l===u}function r(s){const l=s.target;l.removeEventListener("dispose",r);const u=n.get(l);u!==void 0&&(n.delete(l),u.dispose())}function o(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function uf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&jn("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function df(e,n,t,i){const a={},r=new WeakMap;function o(p){const v=p.target;v.index!==null&&n.remove(v.index);for(const L in v.attributes)n.remove(v.attributes[L]);v.removeEventListener("dispose",o),delete a[v.id];const S=r.get(v);S&&(n.remove(S),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function s(p,v){return a[v.id]===!0||(v.addEventListener("dispose",o),a[v.id]=!0,t.memory.geometries++),v}function l(p){const v=p.attributes;for(const S in v)n.update(v[S],e.ARRAY_BUFFER)}function u(p){const v=[],S=p.index,L=p.attributes.position;let A=0;if(S!==null){const C=S.array;A=S.version;for(let R=0,T=C.length;R<T;R+=3){const U=C[R+0],w=C[R+1],N=C[R+2];v.push(U,w,w,N,N,U)}}else if(L!==void 0){const C=L.array;A=L.version;for(let R=0,T=C.length/3-1;R<T;R+=3){const U=R+0,w=R+1,N=R+2;v.push(U,w,w,N,N,U)}}else return;const d=new(So(v)?vo:Eo)(v,1);d.version=A;const c=r.get(p);c&&n.remove(c),r.set(p,d)}function m(p){const v=r.get(p);if(v){const S=p.index;S!==null&&v.version<S.version&&u(p)}else u(p);return r.get(p)}return{get:s,update:l,getWireframeAttribute:m}}function pf(e,n,t){let i;function a(v){i=v}let r,o;function s(v){r=v.type,o=v.bytesPerElement}function l(v,S){e.drawElements(i,S,r,v*o),t.update(S,i,1)}function u(v,S,L){L!==0&&(e.drawElementsInstanced(i,S,r,v*o,L),t.update(S,i,L))}function m(v,S,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,r,v,0,L);let d=0;for(let c=0;c<L;c++)d+=S[c];t.update(d,i,1)}function p(v,S,L,A){if(L===0)return;const d=n.get("WEBGL_multi_draw");if(d===null)for(let c=0;c<v.length;c++)u(v[c]/o,S[c],A[c]);else{d.multiDrawElementsInstancedWEBGL(i,S,0,r,v,0,A,0,L);let c=0;for(let C=0;C<L;C++)c+=S[C]*A[C];t.update(c,i,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=u,this.renderMultiDraw=m,this.renderMultiDrawInstances=p}function hf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(r/3);break;case e.LINES:t.lines+=s*(r/2);break;case e.LINE_STRIP:t.lines+=s*(r-1);break;case e.LINE_LOOP:t.lines+=s*r;break;case e.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function mf(e,n,t){const i=new WeakMap,a=new dt;function r(o,s,l){const u=o.morphTargetInfluences,m=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,p=m!==void 0?m.length:0;let v=i.get(s);if(v===void 0||v.count!==p){let g=function(){N.dispose(),i.delete(s),s.removeEventListener("dispose",g)};v!==void 0&&v.texture.dispose();const S=s.morphAttributes.position!==void 0,L=s.morphAttributes.normal!==void 0,A=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],C=s.morphAttributes.color||[];let R=0;S===!0&&(R=1),L===!0&&(R=2),A===!0&&(R=3);let T=s.attributes.position.count*R,U=1;T>n.maxTextureSize&&(U=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const w=new Float32Array(T*U*4*p),N=new Qr(w,T,U,p);N.type=zt,N.needsUpdate=!0;const y=R*4;for(let _=0;_<p;_++){const x=d[_],F=c[_],V=C[_],W=T*U*4*_;for(let K=0;K<x.count;K++){const z=K*y;S===!0&&(a.fromBufferAttribute(x,K),w[W+z+0]=a.x,w[W+z+1]=a.y,w[W+z+2]=a.z,w[W+z+3]=0),L===!0&&(a.fromBufferAttribute(F,K),w[W+z+4]=a.x,w[W+z+5]=a.y,w[W+z+6]=a.z,w[W+z+7]=0),A===!0&&(a.fromBufferAttribute(V,K),w[W+z+8]=a.x,w[W+z+9]=a.y,w[W+z+10]=a.z,w[W+z+11]=V.itemSize===4?a.w:1)}}v={count:p,texture:N,size:new nt(T,U)},i.set(s,v),s.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let S=0;for(let A=0;A<u.length;A++)S+=u[A];const L=s.morphTargetsRelative?1:1-S;l.getUniforms().setValue(e,"morphTargetBaseInfluence",L),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",v.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:r}}function _f(e,n,t,i){let a=new WeakMap;function r(l){const u=i.render.frame,m=l.geometry,p=n.get(l,m);if(a.get(p)!==u&&(n.update(p),a.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==u&&(t.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const v=l.skeleton;a.get(v)!==u&&(v.update(),a.set(v,u))}return p}function o(){a=new WeakMap}function s(l){const u=l.target;u.removeEventListener("dispose",s),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const fa=new oi,_r=new Hr(1,1),ua=new Qr,da=new Do,pa=new Po,gr=[],vr=[],Er=new Float32Array(16),Sr=new Float32Array(9),Tr=new Float32Array(4);function an(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=gr[a];if(r===void 0&&(r=new Float32Array(a),gr[a]=r),n!==0){i.toArray(r,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(r,s)}return r}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Un(e,n){let t=vr[n];t===void 0&&(t=new Int32Array(n),vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function Tf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Tr.set(i),e.uniformMatrix2fv(this.addr,!1,Tr),st(t,i)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Sr.set(i),e.uniformMatrix3fv(this.addr,!1,Sr),st(t,i)}}function xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Er.set(i),e.uniformMatrix4fv(this.addr,!1,Er),st(t,i)}}function Af(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Lf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function Uf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(_r.compareFunction=zr,r=_r):r=fa,t.setTexture2D(n||r,a)}function If(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||da,a)}function yf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||pa,a)}function Nf(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||ua,a)}function Of(e){switch(e){case 5126:return gf;case 35664:return vf;case 35665:return Ef;case 35666:return Sf;case 35674:return Tf;case 35675:return Mf;case 35676:return xf;case 5124:case 35670:return Af;case 35667:case 35671:return Rf;case 35668:case 35672:return bf;case 35669:case 35673:return Cf;case 5125:return Lf;case 36294:return wf;case 36295:return Pf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return yf;case 36289:case 36303:case 36311:case 36292:return Nf}}function Ff(e,n){e.uniform1fv(this.addr,n)}function Bf(e,n){const t=an(n,this.size,2);e.uniform2fv(this.addr,t)}function Hf(e,n){const t=an(n,this.size,3);e.uniform3fv(this.addr,t)}function Gf(e,n){const t=an(n,this.size,4);e.uniform4fv(this.addr,t)}function Vf(e,n){const t=an(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function kf(e,n){const t=an(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function zf(e,n){const t=an(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Wf(e,n){e.uniform1iv(this.addr,n)}function Xf(e,n){e.uniform2iv(this.addr,n)}function Kf(e,n){e.uniform3iv(this.addr,n)}function qf(e,n){e.uniform4iv(this.addr,n)}function Yf(e,n){e.uniform1uiv(this.addr,n)}function $f(e,n){e.uniform2uiv(this.addr,n)}function jf(e,n){e.uniform3uiv(this.addr,n)}function Zf(e,n){e.uniform4uiv(this.addr,n)}function Qf(e,n,t){const i=this.cache,a=n.length,r=Un(t,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)t.setTexture2D(n[o]||fa,r[o])}function Jf(e,n,t){const i=this.cache,a=n.length,r=Un(t,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)t.setTexture3D(n[o]||da,r[o])}function eu(e,n,t){const i=this.cache,a=n.length,r=Un(t,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)t.setTextureCube(n[o]||pa,r[o])}function tu(e,n,t){const i=this.cache,a=n.length,r=Un(t,a);ot(i,r)||(e.uniform1iv(this.addr,r),st(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(n[o]||ua,r[o])}function nu(e){switch(e){case 5126:return Ff;case 35664:return Bf;case 35665:return Hf;case 35666:return Gf;case 35674:return Vf;case 35675:return kf;case 35676:return zf;case 5124:case 35670:return Wf;case 35667:case 35671:return Xf;case 35668:case 35672:return Kf;case 35669:case 35673:return qf;case 5125:return Yf;case 36294:return $f;case 36295:return jf;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return eu;case 36289:case 36303:case 36311:case 36292:return tu}}class iu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Of(t.type)}}class ru{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nu(t.type)}}class au{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(n,t[s.id],i)}}}const Kn=/(\w+)(\])?(\[|\.)?/g;function Mr(e,n){e.seq.push(n),e.map[n.id]=n}function ou(e,n,t){const i=e.name,a=i.length;for(Kn.lastIndex=0;;){const r=Kn.exec(i),o=Kn.lastIndex;let s=r[1];const l=r[2]==="]",u=r[3];if(l&&(s=s|0),u===void 0||u==="["&&o+2===a){Mr(t,u===void 0?new iu(s,e,n):new ru(s,e,n));break}else{let p=t.map[s];p===void 0&&(p=new au(s),Mr(t,p)),t=p}}}class An{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=n.getActiveUniform(t,a),o=n.getUniformLocation(t,r.name);ou(r,o,this)}}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,o=t.length;r!==o;++r){const s=t[r],l=i[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.id in t&&i.push(o)}return i}}function xr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const su=37297;let cu=0;function lu(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=a;o<r;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const Ar=new ke;function fu(e){rt._getMatrix(Ar,rt.workingColorSpace,e);const n=`mat3( ${Ar.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case na:return[n,"LinearTransferOETF"];case Qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lu(e.getShaderSource(n),s)}else return r}function uu(e,n){const t=fu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function du(e,n){let t;switch(n){case wo:t="Linear";break;case Lo:t="Reinhard";break;case Co:t="Cineon";break;case bo:t="ACESFilmic";break;case Ro:t="AgX";break;case Ao:t="Neutral";break;case xo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sn=new Ge;function pu(){rt.getLuminanceCoefficients(Sn);const e=Sn.x.toFixed(4),n=Sn.y.toFixed(4),t=Sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fn).join(`
`)}function mu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function _u(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),o=r.name;let s=1;r.type===e.FLOAT_MAT2&&(s=2),r.type===e.FLOAT_MAT3&&(s=3),r.type===e.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function fn(e){return e!==""}function br(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function ci(e){return e.replace(gu,Eu)}const vu=new Map;function Eu(e,n){let t=Fe[n];if(t===void 0){const i=vu.get(n);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return ci(t)}const Su=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lr(e){return e.replace(Su,Tu)}function Tu(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function wr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Mu(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Wr?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Mo?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ct&&(n="SHADOWMAP_TYPE_VSM"),n}function xu(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case mn:case rn:n="ENVMAP_TYPE_CUBE";break;case Dn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Au(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case rn:n="ENVMAP_MODE_REFRACTION";break}return n}function Ru(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case No:n="ENVMAP_BLENDING_MULTIPLY";break;case yo:n="ENVMAP_BLENDING_MIX";break;case Io:n="ENVMAP_BLENDING_ADD";break}return n}function bu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Cu(e,n,t,i){const a=e.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=Mu(t),u=xu(t),m=Au(t),p=Ru(t),v=bu(t),S=hu(t),L=mu(r),A=a.createProgram();let d,c,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(fn).join(`
`),d.length>0&&(d+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L].filter(fn).join(`
`),c.length>0&&(c+=`
`)):(d=[wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fn).join(`
`),c=[wr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,L,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMap?"#define "+p:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yt?"#define TONE_MAPPING":"",t.toneMapping!==yt?Fe.tonemapping_pars_fragment:"",t.toneMapping!==yt?du("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,uu("linearToOutputTexel",t.outputColorSpace),pu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fn).join(`
`)),o=ci(o),o=br(o,t),o=Cr(o,t),s=ci(s),s=br(s,t),s=Cr(s,t),o=Lr(o),s=Lr(s),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,d=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,c=["#define varying in",t.glslVersion===ar?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ar?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const R=C+d+o,T=C+c+s,U=xr(a,a.VERTEX_SHADER,R),w=xr(a,a.FRAGMENT_SHADER,T);a.attachShader(A,U),a.attachShader(A,w),t.index0AttributeName!==void 0?a.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(A,0,"position"),a.linkProgram(A);function N(x){if(e.debug.checkShaderErrors){const F=a.getProgramInfoLog(A)||"",V=a.getShaderInfoLog(U)||"",W=a.getShaderInfoLog(w)||"",K=F.trim(),z=V.trim(),j=W.trim();let G=!0,ae=!0;if(a.getProgramParameter(A,a.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,A,U,w);else{const fe=Rr(a,U,"vertex"),pe=Rr(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(A,a.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+K+`
`+fe+`
`+pe)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(z===""||j==="")&&(ae=!1);ae&&(x.diagnostics={runnable:G,programLog:K,vertexShader:{log:z,prefix:d},fragmentShader:{log:j,prefix:c}})}a.deleteShader(U),a.deleteShader(w),y=new An(a,A),g=_u(a,A)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let g;this.getAttributes=function(){return g===void 0&&N(this),g};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=a.getProgramParameter(A,su)),_},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cu++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=U,this.fragmentShader=w,this}let Lu=0;class wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Pu(n),t.set(n,i)),i}}class Pu{constructor(n){this.id=Lu++,this.code=n,this.usedTimes=0}}function Du(e,n,t,i,a,r,o){const s=new To,l=new wu,u=new Set,m=[],p=a.logarithmicDepthBuffer,v=a.vertexTextures;let S=a.precision;const L={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(g){return u.add(g),g===0?"uv":`uv${g}`}function d(g,_,x,F,V){const W=F.fog,K=V.geometry,z=g.isMeshStandardMaterial?F.environment:null,j=(g.isMeshStandardMaterial?t:n).get(g.envMap||z),G=j&&j.mapping===Dn?j.image.height:null,ae=L[g.type];g.precision!==null&&(S=a.getMaxPrecision(g.precision),S!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",S,"instead."));const fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pe=fe!==void 0?fe.length:0;let Ne=0;K.morphAttributes.position!==void 0&&(Ne=1),K.morphAttributes.normal!==void 0&&(Ne=2),K.morphAttributes.color!==void 0&&(Ne=3);let Ue,We,Q,O;if(ae){const Xe=xt[ae];Ue=Xe.vertexShader,We=Xe.fragmentShader}else Ue=g.vertexShader,We=g.fragmentShader,l.update(g),Q=l.getVertexShaderID(g),O=l.getFragmentShaderID(g);const k=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),Ee=V.isInstancedMesh===!0,ue=V.isBatchedMesh===!0,Ie=!!g.map,Ye=!!g.matcap,M=!!j,$e=!!g.aoMap,Pe=!!g.lightMap,be=!!g.bumpMap,me=!!g.normalMap,Je=!!g.displacementMap,ve=!!g.emissiveMap,Oe=!!g.metalnessMap,ct=!!g.roughnessMap,at=g.anisotropy>0,E=g.clearcoat>0,f=g.dispersion>0,I=g.iridescence>0,q=g.sheen>0,$=g.transmission>0,X=at&&!!g.anisotropyMap,xe=E&&!!g.clearcoatMap,ne=E&&!!g.clearcoatNormalMap,Se=E&&!!g.clearcoatRoughnessMap,Te=I&&!!g.iridescenceMap,ee=I&&!!g.iridescenceThicknessMap,le=q&&!!g.sheenColorMap,Le=q&&!!g.sheenRoughnessMap,Me=!!g.specularMap,oe=!!g.specularColorMap,ye=!!g.specularIntensityMap,b=$&&!!g.transmissionMap,te=$&&!!g.thicknessMap,ie=!!g.gradientMap,he=!!g.alphaMap,Z=g.alphaTest>0,Y=!!g.alphaHash,ge=!!g.extensions;let De=yt;g.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=e.toneMapping);const je={shaderID:ae,shaderType:g.type,shaderName:g.name,vertexShader:Ue,fragmentShader:We,defines:g.defines,customVertexShaderID:Q,customFragmentShaderID:O,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:S,batching:ue,batchingColor:ue&&V._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&V.instanceColor!==null,instancingMorph:Ee&&V.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mt,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ye,envMap:M,envMapMode:M&&j.mapping,envMapCubeUVHeight:G,aoMap:$e,lightMap:Pe,bumpMap:be,normalMap:me,displacementMap:v&&Je,emissiveMap:ve,normalMapObjectSpace:me&&g.normalMapType===go,normalMapTangentSpace:me&&g.normalMapType===_o,metalnessMap:Oe,roughnessMap:ct,anisotropy:at,anisotropyMap:X,clearcoat:E,clearcoatMap:xe,clearcoatNormalMap:ne,clearcoatRoughnessMap:Se,dispersion:f,iridescence:I,iridescenceMap:Te,iridescenceThicknessMap:ee,sheen:q,sheenColorMap:le,sheenRoughnessMap:Le,specularMap:Me,specularColorMap:oe,specularIntensityMap:ye,transmission:$,transmissionMap:b,thicknessMap:te,gradientMap:ie,opaque:g.transparent===!1&&g.blending===Mn&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:Z,alphaHash:Y,combine:g.combine,mapUv:Ie&&A(g.map.channel),aoMapUv:$e&&A(g.aoMap.channel),lightMapUv:Pe&&A(g.lightMap.channel),bumpMapUv:be&&A(g.bumpMap.channel),normalMapUv:me&&A(g.normalMap.channel),displacementMapUv:Je&&A(g.displacementMap.channel),emissiveMapUv:ve&&A(g.emissiveMap.channel),metalnessMapUv:Oe&&A(g.metalnessMap.channel),roughnessMapUv:ct&&A(g.roughnessMap.channel),anisotropyMapUv:X&&A(g.anisotropyMap.channel),clearcoatMapUv:xe&&A(g.clearcoatMap.channel),clearcoatNormalMapUv:ne&&A(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&A(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&A(g.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&A(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&A(g.sheenColorMap.channel),sheenRoughnessMapUv:Le&&A(g.sheenRoughnessMap.channel),specularMapUv:Me&&A(g.specularMap.channel),specularColorMapUv:oe&&A(g.specularColorMap.channel),specularIntensityMapUv:ye&&A(g.specularIntensityMap.channel),transmissionMapUv:b&&A(g.transmissionMap.channel),thicknessMapUv:te&&A(g.thicknessMap.channel),alphaMapUv:he&&A(g.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(me||at),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(Ie||he),fog:!!W,useFog:g.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:g.flatShading===!0&&g.wireframe===!1,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:se,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&x.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===Qe,decodeVideoTextureEmissive:ve&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===Qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===St,flipSided:g.side===Et,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ge&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&g.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return je.vertexUv1s=u.has(1),je.vertexUv2s=u.has(2),je.vertexUv3s=u.has(3),u.clear(),je}function c(g){const _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(const x in g.defines)_.push(x),_.push(g.defines[x]);return g.isRawShaderMaterial===!1&&(C(_,g),R(_,g),_.push(e.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()}function C(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function R(g,_){s.disableAll(),_.supportsVertexTextures&&s.enable(0),_.instancing&&s.enable(1),_.instancingColor&&s.enable(2),_.instancingMorph&&s.enable(3),_.matcap&&s.enable(4),_.envMap&&s.enable(5),_.normalMapObjectSpace&&s.enable(6),_.normalMapTangentSpace&&s.enable(7),_.clearcoat&&s.enable(8),_.iridescence&&s.enable(9),_.alphaTest&&s.enable(10),_.vertexColors&&s.enable(11),_.vertexAlphas&&s.enable(12),_.vertexUv1s&&s.enable(13),_.vertexUv2s&&s.enable(14),_.vertexUv3s&&s.enable(15),_.vertexTangents&&s.enable(16),_.anisotropy&&s.enable(17),_.alphaHash&&s.enable(18),_.batching&&s.enable(19),_.dispersion&&s.enable(20),_.batchingColor&&s.enable(21),_.gradientMap&&s.enable(22),g.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reversedDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),g.push(s.mask)}function T(g){const _=L[g.type];let x;if(_){const F=xt[_];x=mo.clone(F.uniforms)}else x=g.uniforms;return x}function U(g,_){let x;for(let F=0,V=m.length;F<V;F++){const W=m[F];if(W.cacheKey===_){x=W,++x.usedTimes;break}}return x===void 0&&(x=new Cu(e,_,g,r),m.push(x)),x}function w(g){if(--g.usedTimes===0){const _=m.indexOf(g);m[_]=m[m.length-1],m.pop(),g.destroy()}}function N(g){l.remove(g)}function y(){l.dispose()}return{getParameters:d,getProgramCacheKey:c,getUniforms:T,acquireProgram:U,releaseProgram:w,releaseShaderCache:N,programs:m,dispose:y}}function Uu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function a(o,s,l){e.get(o)[s]=l}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Iu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function Pr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Dr(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function o(p,v,S,L,A,d){let c=e[n];return c===void 0?(c={id:p.id,object:p,geometry:v,material:S,groupOrder:L,renderOrder:p.renderOrder,z:A,group:d},e[n]=c):(c.id=p.id,c.object=p,c.geometry=v,c.material=S,c.groupOrder=L,c.renderOrder=p.renderOrder,c.z=A,c.group=d),n++,c}function s(p,v,S,L,A,d){const c=o(p,v,S,L,A,d);S.transmission>0?i.push(c):S.transparent===!0?a.push(c):t.push(c)}function l(p,v,S,L,A,d){const c=o(p,v,S,L,A,d);S.transmission>0?i.unshift(c):S.transparent===!0?a.unshift(c):t.unshift(c)}function u(p,v){t.length>1&&t.sort(p||Iu),i.length>1&&i.sort(v||Pr),a.length>1&&a.sort(v||Pr)}function m(){for(let p=n,v=e.length;p<v;p++){const S=e[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:s,unshift:l,finish:m,sort:u}}function yu(){let e=new WeakMap;function n(i,a){const r=e.get(i);let o;return r===void 0?(o=new Dr,e.set(i,[o])):a>=r.length?(o=new Dr,r.push(o)):o=r[a],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Nu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ge,color:new ze};break;case"SpotLight":t={position:new Ge,direction:new Ge,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ge,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ge,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[n.id]=t,t}}}function Ou(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Fu=0;function Bu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Hu(e){const n=new Nu,t=Ou(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Ge);const a=new Ge,r=new Dt,o=new Dt;function s(u){let m=0,p=0,v=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let S=0,L=0,A=0,d=0,c=0,C=0,R=0,T=0,U=0,w=0,N=0;u.sort(Bu);for(let g=0,_=u.length;g<_;g++){const x=u[g],F=x.color,V=x.intensity,W=x.distance,K=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)m+=F.r*V,p+=F.g*V,v+=F.b*V;else if(x.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(x.sh.coefficients[z],V);N++}else if(x.isDirectionalLight){const z=n.get(x);if(z.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const j=x.shadow,G=t.get(x);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.directionalShadow[S]=G,i.directionalShadowMap[S]=K,i.directionalShadowMatrix[S]=x.shadow.matrix,C++}i.directional[S]=z,S++}else if(x.isSpotLight){const z=n.get(x);z.position.setFromMatrixPosition(x.matrixWorld),z.color.copy(F).multiplyScalar(V),z.distance=W,z.coneCos=Math.cos(x.angle),z.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),z.decay=x.decay,i.spot[A]=z;const j=x.shadow;if(x.map&&(i.spotLightMap[U]=x.map,U++,j.updateMatrices(x),x.castShadow&&w++),i.spotLightMatrix[A]=j.matrix,x.castShadow){const G=t.get(x);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.spotShadow[A]=G,i.spotShadowMap[A]=K,T++}A++}else if(x.isRectAreaLight){const z=n.get(x);z.color.copy(F).multiplyScalar(V),z.halfWidth.set(x.width*.5,0,0),z.halfHeight.set(0,x.height*.5,0),i.rectArea[d]=z,d++}else if(x.isPointLight){const z=n.get(x);if(z.color.copy(x.color).multiplyScalar(x.intensity),z.distance=x.distance,z.decay=x.decay,x.castShadow){const j=x.shadow,G=t.get(x);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,i.pointShadow[L]=G,i.pointShadowMap[L]=K,i.pointShadowMatrix[L]=x.shadow.matrix,R++}i.point[L]=z,L++}else if(x.isHemisphereLight){const z=n.get(x);z.skyColor.copy(x.color).multiplyScalar(V),z.groundColor.copy(x.groundColor).multiplyScalar(V),i.hemi[c]=z,c++}}d>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=p,i.ambient[2]=v;const y=i.hash;(y.directionalLength!==S||y.pointLength!==L||y.spotLength!==A||y.rectAreaLength!==d||y.hemiLength!==c||y.numDirectionalShadows!==C||y.numPointShadows!==R||y.numSpotShadows!==T||y.numSpotMaps!==U||y.numLightProbes!==N)&&(i.directional.length=S,i.spot.length=A,i.rectArea.length=d,i.point.length=L,i.hemi.length=c,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+U-w,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=N,y.directionalLength=S,y.pointLength=L,y.spotLength=A,y.rectAreaLength=d,y.hemiLength=c,y.numDirectionalShadows=C,y.numPointShadows=R,y.numSpotShadows=T,y.numSpotMaps=U,y.numLightProbes=N,i.version=Fu++)}function l(u,m){let p=0,v=0,S=0,L=0,A=0;const d=m.matrixWorldInverse;for(let c=0,C=u.length;c<C;c++){const R=u[c];if(R.isDirectionalLight){const T=i.directional[p];T.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),p++}else if(R.isSpotLight){const T=i.spot[S];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(d),S++}else if(R.isRectAreaLight){const T=i.rectArea[L];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),o.identity(),r.copy(R.matrixWorld),r.premultiply(d),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),L++}else if(R.isPointLight){const T=i.point[v];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),v++}else if(R.isHemisphereLight){const T=i.hemi[A];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(d),A++}}}return{setup:s,setupView:l,state:i}}function Ur(e){const n=new Hu(e),t=[],i=[];function a(m){u.camera=m,t.length=0,i.length=0}function r(m){t.push(m)}function o(m){i.push(m)}function s(){n.setup(t)}function l(m){n.setupView(t,m)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:s,setupLightsView:l,pushLight:r,pushShadow:o}}function Gu(e){let n=new WeakMap;function t(a,r=0){const o=n.get(a);let s;return o===void 0?(s=new Ur(e),n.set(a,[s])):r>=o.length?(s=new Ur(e),o.push(s)):s=o[r],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ku=`uniform sampler2D shadow_pass;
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
}`;function zu(e,n,t){let i=new Br;const a=new nt,r=new nt,o=new dt,s=new Ja({depthPacking:eo}),l=new to,u={},m=t.maxTextureSize,p={[nn]:Et,[Et]:nn,[St]:St},v=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Vu,fragmentShader:ku}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const L=new di;L.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new At(L,v),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let c=this.type;this.render=function(w,N,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Kt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const V=c!==Ct&&this.type===Ct,W=c===Ct&&this.type!==Ct;for(let K=0,z=w.length;K<z;K++){const j=w[K],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const ae=G.getFrameExtents();if(a.multiply(ae),r.copy(G.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(r.x=Math.floor(m/ae.x),a.x=r.x*ae.x,G.mapSize.x=r.x),a.y>m&&(r.y=Math.floor(m/ae.y),a.y=r.y*ae.y,G.mapSize.y=r.y)),G.map===null||V===!0||W===!0){const pe=this.type!==Ct?{minFilter:Wt,magFilter:Wt}:{};G.map!==null&&G.map.dispose(),G.map=new qt(a.x,a.y,pe),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();const fe=G.getViewportCount();for(let pe=0;pe<fe;pe++){const Ne=G.getViewport(pe);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),F.viewport(o),G.updateMatrices(j,pe),i=G.getFrustum(),T(N,y,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Ct&&C(G,y),G.needsUpdate=!1}c=this.type,d.needsUpdate=!1,e.setRenderTarget(g,_,x)};function C(w,N){const y=n.update(A);v.defines.VSM_SAMPLES!==w.blurSamples&&(v.defines.VSM_SAMPLES=w.blurSamples,S.defines.VSM_SAMPLES=w.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qt(a.x,a.y)),v.uniforms.shadow_pass.value=w.map.texture,v.uniforms.resolution.value=w.mapSize,v.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(N,null,y,v,A,null),S.uniforms.shadow_pass.value=w.mapPass.texture,S.uniforms.resolution.value=w.mapSize,S.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(N,null,y,S,A,null)}function R(w,N,y,g){let _=null;const x=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(x!==void 0)_=x;else if(_=y.isPointLight===!0?l:s,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const F=_.uuid,V=N.uuid;let W=u[F];W===void 0&&(W={},u[F]=W);let K=W[V];K===void 0&&(K=_.clone(),W[V]=K,N.addEventListener("dispose",U)),_=K}if(_.visible=N.visible,_.wireframe=N.wireframe,g===Ct?_.side=N.shadowSide!==null?N.shadowSide:N.side:_.side=N.shadowSide!==null?N.shadowSide:p[N.side],_.alphaMap=N.alphaMap,_.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,_.map=N.map,_.clipShadows=N.clipShadows,_.clippingPlanes=N.clippingPlanes,_.clipIntersection=N.clipIntersection,_.displacementMap=N.displacementMap,_.displacementScale=N.displacementScale,_.displacementBias=N.displacementBias,_.wireframeLinewidth=N.wireframeLinewidth,_.linewidth=N.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=e.properties.get(_);F.light=y}return _}function T(w,N,y,g,_){if(w.visible===!1)return;if(w.layers.test(N.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ct)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const V=n.update(w),W=w.material;if(Array.isArray(W)){const K=V.groups;for(let z=0,j=K.length;z<j;z++){const G=K[z],ae=W[G.materialIndex];if(ae&&ae.visible){const fe=R(w,ae,g,_);w.onBeforeShadow(e,w,N,y,V,fe,G),e.renderBufferDirect(y,null,V,fe,w,G),w.onAfterShadow(e,w,N,y,V,fe,G)}}}else if(W.visible){const K=R(w,W,g,_);w.onBeforeShadow(e,w,N,y,V,K,null),e.renderBufferDirect(y,null,V,K,w,null),w.onAfterShadow(e,w,N,y,V,K,null)}}const F=w.children;for(let V=0,W=F.length;V<W;V++)T(F[V],N,y,g,_)}function U(w){w.target.removeEventListener("dispose",U);for(const y in u){const g=u[y],_=w.target.uuid;_ in g&&(g[_].dispose(),delete g[_])}}}const Wu={[ii]:ni,[ti]:Qn,[ei]:Zn,[bn]:Jn,[ni]:ii,[Qn]:ti,[Zn]:ei,[Jn]:bn};function Xu(e,n){function t(){let b=!1;const te=new dt;let ie=null;const he=new dt(0,0,0,0);return{setMask:function(Z){ie!==Z&&!b&&(e.colorMask(Z,Z,Z,Z),ie=Z)},setLocked:function(Z){b=Z},setClear:function(Z,Y,ge,De,je){je===!0&&(Z*=De,Y*=De,ge*=De),te.set(Z,Y,ge,De),he.equals(te)===!1&&(e.clearColor(Z,Y,ge,De),he.copy(te))},reset:function(){b=!1,ie=null,he.set(-1,0,0,0)}}}function i(){let b=!1,te=!1,ie=null,he=null,Z=null;return{setReversed:function(Y){if(te!==Y){const ge=n.get("EXT_clip_control");Y?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=Y;const De=Z;Z=null,this.setClear(De)}},getReversed:function(){return te},setTest:function(Y){Y?k(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(Y){ie!==Y&&!b&&(e.depthMask(Y),ie=Y)},setFunc:function(Y){if(te&&(Y=Wu[Y]),he!==Y){switch(Y){case ii:e.depthFunc(e.NEVER);break;case ni:e.depthFunc(e.ALWAYS);break;case ti:e.depthFunc(e.LESS);break;case bn:e.depthFunc(e.LEQUAL);break;case ei:e.depthFunc(e.EQUAL);break;case Jn:e.depthFunc(e.GEQUAL);break;case Qn:e.depthFunc(e.GREATER);break;case Zn:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=Y}},setLocked:function(Y){b=Y},setClear:function(Y){Z!==Y&&(te&&(Y=1-Y),e.clearDepth(Y),Z=Y)},reset:function(){b=!1,ie=null,he=null,Z=null,te=!1}}}function a(){let b=!1,te=null,ie=null,he=null,Z=null,Y=null,ge=null,De=null,je=null;return{setTest:function(Xe){b||(Xe?k(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(Xe){te!==Xe&&!b&&(e.stencilMask(Xe),te=Xe)},setFunc:function(Xe,bt,Tt){(ie!==Xe||he!==bt||Z!==Tt)&&(e.stencilFunc(Xe,bt,Tt),ie=Xe,he=bt,Z=Tt)},setOp:function(Xe,bt,Tt){(Y!==Xe||ge!==bt||De!==Tt)&&(e.stencilOp(Xe,bt,Tt),Y=Xe,ge=bt,De=Tt)},setLocked:function(Xe){b=Xe},setClear:function(Xe){je!==Xe&&(e.clearStencil(Xe),je=Xe)},reset:function(){b=!1,te=null,ie=null,he=null,Z=null,Y=null,ge=null,De=null,je=null}}}const r=new t,o=new i,s=new a,l=new WeakMap,u=new WeakMap;let m={},p={},v=new WeakMap,S=[],L=null,A=!1,d=null,c=null,C=null,R=null,T=null,U=null,w=null,N=new ze(0,0,0),y=0,g=!1,_=null,x=null,F=null,V=null,W=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=j>=2);let ae=null,fe={};const pe=e.getParameter(e.SCISSOR_BOX),Ne=e.getParameter(e.VIEWPORT),Ue=new dt().fromArray(pe),We=new dt().fromArray(Ne);function Q(b,te,ie,he){const Z=new Uint8Array(4),Y=e.createTexture();e.bindTexture(b,Y),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ge=0;ge<ie;ge++)b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(te+ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return Y}const O={};O[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),O[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),O[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),k(e.DEPTH_TEST),o.setFunc(bn),be(!1),me(Ji),k(e.CULL_FACE),$e(Kt);function k(b){m[b]!==!0&&(e.enable(b),m[b]=!0)}function se(b){m[b]!==!1&&(e.disable(b),m[b]=!1)}function Ee(b,te){return p[b]!==te?(e.bindFramebuffer(b,te),p[b]=te,b===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=te),b===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=te),!0):!1}function ue(b,te){let ie=S,he=!1;if(b){ie=v.get(te),ie===void 0&&(ie=[],v.set(te,ie));const Z=b.textures;if(ie.length!==Z.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,ge=Z.length;Y<ge;Y++)ie[Y]=e.COLOR_ATTACHMENT0+Y;ie.length=Z.length,he=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,he=!0);he&&e.drawBuffers(ie)}function Ie(b){return L!==b?(e.useProgram(b),L=b,!0):!1}const Ye={[sn]:e.FUNC_ADD,[wa]:e.FUNC_SUBTRACT,[La]:e.FUNC_REVERSE_SUBTRACT};Ye[Oo]=e.MIN,Ye[Fo]=e.MAX;const M={[Wa]:e.ZERO,[za]:e.ONE,[ka]:e.SRC_COLOR,[Va]:e.SRC_ALPHA,[Ga]:e.SRC_ALPHA_SATURATE,[Ha]:e.DST_COLOR,[Ba]:e.DST_ALPHA,[Fa]:e.ONE_MINUS_SRC_COLOR,[Oa]:e.ONE_MINUS_SRC_ALPHA,[Na]:e.ONE_MINUS_DST_COLOR,[ya]:e.ONE_MINUS_DST_ALPHA,[Ia]:e.CONSTANT_COLOR,[Ua]:e.ONE_MINUS_CONSTANT_COLOR,[Da]:e.CONSTANT_ALPHA,[Pa]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(b,te,ie,he,Z,Y,ge,De,je,Xe){if(b===Kt){A===!0&&(se(e.BLEND),A=!1);return}if(A===!1&&(k(e.BLEND),A=!0),b!==po){if(b!==d||Xe!==g){if((c!==sn||T!==sn)&&(e.blendEquation(e.FUNC_ADD),c=sn,T=sn),Xe)switch(b){case Mn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nr:e.blendFunc(e.ONE,e.ONE);break;case tr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case er:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Mn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case tr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case er:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}C=null,R=null,U=null,w=null,N.set(0,0,0),y=0,d=b,g=Xe}return}Z=Z||te,Y=Y||ie,ge=ge||he,(te!==c||Z!==T)&&(e.blendEquationSeparate(Ye[te],Ye[Z]),c=te,T=Z),(ie!==C||he!==R||Y!==U||ge!==w)&&(e.blendFuncSeparate(M[ie],M[he],M[Y],M[ge]),C=ie,R=he,U=Y,w=ge),(De.equals(N)===!1||je!==y)&&(e.blendColor(De.r,De.g,De.b,je),N.copy(De),y=je),d=b,g=!1}function Pe(b,te){b.side===St?se(e.CULL_FACE):k(e.CULL_FACE);let ie=b.side===Et;te&&(ie=!ie),be(ie),b.blending===Mn&&b.transparent===!1?$e(Kt):$e(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),r.setMask(b.colorWrite);const he=b.stencilWrite;s.setTest(he),he&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ve(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?k(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(b){_!==b&&(b?e.frontFace(e.CW):e.frontFace(e.CCW),_=b)}function me(b){b!==fo?(k(e.CULL_FACE),b!==x&&(b===Ji?e.cullFace(e.BACK):b===uo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):se(e.CULL_FACE),x=b}function Je(b){b!==F&&(z&&e.lineWidth(b),F=b)}function ve(b,te,ie){b?(k(e.POLYGON_OFFSET_FILL),(V!==te||W!==ie)&&(e.polygonOffset(te,ie),V=te,W=ie)):se(e.POLYGON_OFFSET_FILL)}function Oe(b){b?k(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ct(b){b===void 0&&(b=e.TEXTURE0+K-1),ae!==b&&(e.activeTexture(b),ae=b)}function at(b,te,ie){ie===void 0&&(ae===null?ie=e.TEXTURE0+K-1:ie=ae);let he=fe[ie];he===void 0&&(he={type:void 0,texture:void 0},fe[ie]=he),(he.type!==b||he.texture!==te)&&(ae!==ie&&(e.activeTexture(ie),ae=ie),e.bindTexture(b,te||O[b]),he.type=b,he.texture=te)}function E(){const b=fe[ae];b!==void 0&&b.type!==void 0&&(e.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function f(){try{e.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function I(){try{e.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function q(){try{e.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function $(){try{e.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ne(){try{e.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Se(){try{e.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Te(){try{e.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ee(){try{e.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function le(b){Ue.equals(b)===!1&&(e.scissor(b.x,b.y,b.z,b.w),Ue.copy(b))}function Le(b){We.equals(b)===!1&&(e.viewport(b.x,b.y,b.z,b.w),We.copy(b))}function Me(b,te){let ie=u.get(te);ie===void 0&&(ie=new WeakMap,u.set(te,ie));let he=ie.get(b);he===void 0&&(he=e.getUniformBlockIndex(te,b.name),ie.set(b,he))}function oe(b,te){const he=u.get(te).get(b);l.get(te)!==he&&(e.uniformBlockBinding(te,he,b.__bindingPointIndex),l.set(te,he))}function ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),m={},ae=null,fe={},p={},v=new WeakMap,S=[],L=null,A=!1,d=null,c=null,C=null,R=null,T=null,U=null,w=null,N=new ze(0,0,0),y=0,g=!1,_=null,x=null,F=null,V=null,W=null,Ue.set(0,0,e.canvas.width,e.canvas.height),We.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:k,disable:se,bindFramebuffer:Ee,drawBuffers:ue,useProgram:Ie,setBlending:$e,setMaterial:Pe,setFlipSided:be,setCullFace:me,setLineWidth:Je,setPolygonOffset:ve,setScissorTest:Oe,activeTexture:ct,bindTexture:at,unbindTexture:E,compressedTexImage2D:f,compressedTexImage3D:I,texImage2D:Te,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:Se,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:xe,scissor:le,viewport:Le,reset:ye}}function Ku(e,n,t,i,a,r,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new nt,m=new WeakMap;let p;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function L(E,f){return S?new OffscreenCanvas(E,f):Uo("canvas")}function A(E,f,I){let q=1;const $=at(E);if(($.width>I||$.height>I)&&(q=I/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const X=Math.floor(q*$.width),xe=Math.floor(q*$.height);p===void 0&&(p=L(X,xe));const ne=f?L(X,xe):p;return ne.width=X,ne.height=xe,ne.getContext("2d").drawImage(E,0,0,X,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+xe+")."),ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function d(E){return E.generateMipmaps}function c(E){e.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(E,f,I,q,$=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=f;if(f===e.RED&&(I===e.FLOAT&&(X=e.R32F),I===e.HALF_FLOAT&&(X=e.R16F),I===e.UNSIGNED_BYTE&&(X=e.R8)),f===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.R8UI),I===e.UNSIGNED_SHORT&&(X=e.R16UI),I===e.UNSIGNED_INT&&(X=e.R32UI),I===e.BYTE&&(X=e.R8I),I===e.SHORT&&(X=e.R16I),I===e.INT&&(X=e.R32I)),f===e.RG&&(I===e.FLOAT&&(X=e.RG32F),I===e.HALF_FLOAT&&(X=e.RG16F),I===e.UNSIGNED_BYTE&&(X=e.RG8)),f===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RG8UI),I===e.UNSIGNED_SHORT&&(X=e.RG16UI),I===e.UNSIGNED_INT&&(X=e.RG32UI),I===e.BYTE&&(X=e.RG8I),I===e.SHORT&&(X=e.RG16I),I===e.INT&&(X=e.RG32I)),f===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGB8UI),I===e.UNSIGNED_SHORT&&(X=e.RGB16UI),I===e.UNSIGNED_INT&&(X=e.RGB32UI),I===e.BYTE&&(X=e.RGB8I),I===e.SHORT&&(X=e.RGB16I),I===e.INT&&(X=e.RGB32I)),f===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),I===e.UNSIGNED_INT&&(X=e.RGBA32UI),I===e.BYTE&&(X=e.RGBA8I),I===e.SHORT&&(X=e.RGBA16I),I===e.INT&&(X=e.RGBA32I)),f===e.RGB&&(I===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),f===e.RGBA){const xe=$?na:rt.getTransfer(q);I===e.FLOAT&&(X=e.RGBA32F),I===e.HALF_FLOAT&&(X=e.RGBA16F),I===e.UNSIGNED_BYTE&&(X=xe===Qe?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&n.get("EXT_color_buffer_float"),X}function T(E,f){let I;return E?f===null||f===hn||f===pn?I=e.DEPTH24_STENCIL8:f===zt?I=e.DEPTH32F_STENCIL8:f===Ln&&(I=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):f===null||f===hn||f===pn?I=e.DEPTH_COMPONENT24:f===zt?I=e.DEPTH_COMPONENT32F:f===Ln&&(I=e.DEPTH_COMPONENT16),I}function U(E,f){return d(E)===!0||E.isFramebufferTexture&&E.minFilter!==Wt&&E.minFilter!==Pt?Math.log2(Math.max(f.width,f.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?f.mipmaps.length:1}function w(E){const f=E.target;f.removeEventListener("dispose",w),y(f),f.isVideoTexture&&m.delete(f)}function N(E){const f=E.target;f.removeEventListener("dispose",N),_(f)}function y(E){const f=i.get(E);if(f.__webglInit===void 0)return;const I=E.source,q=v.get(I);if(q){const $=q[f.__cacheKey];$.usedTimes--,$.usedTimes===0&&g(E),Object.keys(q).length===0&&v.delete(I)}i.remove(E)}function g(E){const f=i.get(E);e.deleteTexture(f.__webglTexture);const I=E.source,q=v.get(I);delete q[f.__cacheKey],o.memory.textures--}function _(E){const f=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(f.__webglFramebuffer[q]))for(let $=0;$<f.__webglFramebuffer[q].length;$++)e.deleteFramebuffer(f.__webglFramebuffer[q][$]);else e.deleteFramebuffer(f.__webglFramebuffer[q]);f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer[q])}else{if(Array.isArray(f.__webglFramebuffer))for(let q=0;q<f.__webglFramebuffer.length;q++)e.deleteFramebuffer(f.__webglFramebuffer[q]);else e.deleteFramebuffer(f.__webglFramebuffer);if(f.__webglDepthbuffer&&e.deleteRenderbuffer(f.__webglDepthbuffer),f.__webglMultisampledFramebuffer&&e.deleteFramebuffer(f.__webglMultisampledFramebuffer),f.__webglColorRenderbuffer)for(let q=0;q<f.__webglColorRenderbuffer.length;q++)f.__webglColorRenderbuffer[q]&&e.deleteRenderbuffer(f.__webglColorRenderbuffer[q]);f.__webglDepthRenderbuffer&&e.deleteRenderbuffer(f.__webglDepthRenderbuffer)}const I=E.textures;for(let q=0,$=I.length;q<$;q++){const X=i.get(I[q]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(I[q])}i.remove(E)}let x=0;function F(){x=0}function V(){const E=x;return E>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),x+=1,E}function W(E){const f=[];return f.push(E.wrapS),f.push(E.wrapT),f.push(E.wrapR||0),f.push(E.magFilter),f.push(E.minFilter),f.push(E.anisotropy),f.push(E.internalFormat),f.push(E.format),f.push(E.type),f.push(E.generateMipmaps),f.push(E.premultiplyAlpha),f.push(E.flipY),f.push(E.unpackAlignment),f.push(E.colorSpace),f.join()}function K(E,f){const I=i.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&I.__version!==E.version){const q=E.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(I,E,f);return}}else E.isExternalTexture&&(I.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+f)}function z(E,f){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){O(I,E,f);return}t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+f)}function j(E,f){const I=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&I.__version!==E.version){O(I,E,f);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+f)}function G(E,f){const I=i.get(E);if(E.version>0&&I.__version!==E.version){k(I,E,f);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+f)}const ae={[Cn]:e.REPEAT,[Vr]:e.CLAMP_TO_EDGE,[Gr]:e.MIRRORED_REPEAT},fe={[Wt]:e.NEAREST,[kr]:e.NEAREST_MIPMAP_NEAREST,[ln]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Tn]:e.LINEAR_MIPMAP_NEAREST,[kt]:e.LINEAR_MIPMAP_LINEAR},pe={[Za]:e.NEVER,[ja]:e.ALWAYS,[$a]:e.LESS,[zr]:e.LEQUAL,[Ya]:e.EQUAL,[qa]:e.GEQUAL,[Ka]:e.GREATER,[Xa]:e.NOTEQUAL};function Ne(E,f){if(f.type===zt&&n.has("OES_texture_float_linear")===!1&&(f.magFilter===Pt||f.magFilter===Tn||f.magFilter===ln||f.magFilter===kt||f.minFilter===Pt||f.minFilter===Tn||f.minFilter===ln||f.minFilter===kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,ae[f.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,ae[f.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,ae[f.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,fe[f.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,fe[f.minFilter]),f.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,pe[f.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(f.magFilter===Wt||f.minFilter!==ln&&f.minFilter!==kt||f.type===zt&&n.has("OES_texture_float_linear")===!1)return;if(f.anisotropy>1||i.get(f).__currentAnisotropy){const I=n.get("EXT_texture_filter_anisotropic");e.texParameterf(E,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(f.anisotropy,a.getMaxAnisotropy())),i.get(f).__currentAnisotropy=f.anisotropy}}}function Ue(E,f){let I=!1;E.__webglInit===void 0&&(E.__webglInit=!0,f.addEventListener("dispose",w));const q=f.source;let $=v.get(q);$===void 0&&($={},v.set(q,$));const X=W(f);if(X!==E.__cacheKey){$[X]===void 0&&($[X]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),$[X].usedTimes++;const xe=$[E.__cacheKey];xe!==void 0&&($[E.__cacheKey].usedTimes--,xe.usedTimes===0&&g(f)),E.__cacheKey=X,E.__webglTexture=$[X].texture}return I}function We(E,f,I){return Math.floor(Math.floor(E/I)/f)}function Q(E,f,I,q){const X=E.updateRanges;if(X.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,f.width,f.height,I,q,f.data);else{X.sort((ee,le)=>ee.start-le.start);let xe=0;for(let ee=1;ee<X.length;ee++){const le=X[xe],Le=X[ee],Me=le.start+le.count,oe=We(Le.start,f.width,4),ye=We(le.start,f.width,4);Le.start<=Me+1&&oe===ye&&We(Le.start+Le.count-1,f.width,4)===oe?le.count=Math.max(le.count,Le.start+Le.count-le.start):(++xe,X[xe]=Le)}X.length=xe+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),Se=e.getParameter(e.UNPACK_SKIP_PIXELS),Te=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,f.width);for(let ee=0,le=X.length;ee<le;ee++){const Le=X[ee],Me=Math.floor(Le.start/4),oe=Math.ceil(Le.count/4),ye=Me%f.width,b=Math.floor(Me/f.width),te=oe,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,b),t.texSubImage2D(e.TEXTURE_2D,0,ye,b,te,ie,I,q,f.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Se),e.pixelStorei(e.UNPACK_SKIP_ROWS,Te)}}function O(E,f,I){let q=e.TEXTURE_2D;(f.isDataArrayTexture||f.isCompressedArrayTexture)&&(q=e.TEXTURE_2D_ARRAY),f.isData3DTexture&&(q=e.TEXTURE_3D);const $=Ue(E,f),X=f.source;t.bindTexture(q,E.__webglTexture,e.TEXTURE0+I);const xe=i.get(X);if(X.version!==xe.__version||$===!0){t.activeTexture(e.TEXTURE0+I);const ne=rt.getPrimaries(rt.workingColorSpace),Se=f.colorSpace===Zt?null:rt.getPrimaries(f.colorSpace),Te=f.colorSpace===Zt||ne===Se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ee=A(f.image,!1,a.maxTextureSize);ee=ct(f,ee);const le=r.convert(f.format,f.colorSpace),Le=r.convert(f.type);let Me=R(f.internalFormat,le,Le,f.colorSpace,f.isVideoTexture);Ne(q,f);let oe;const ye=f.mipmaps,b=f.isVideoTexture!==!0,te=xe.__version===void 0||$===!0,ie=X.dataReady,he=U(f,ee);if(f.isDepthTexture)Me=T(f.format===Rn,f.type),te&&(b?t.texStorage2D(e.TEXTURE_2D,1,Me,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,Me,ee.width,ee.height,0,le,Le,null));else if(f.isDataTexture)if(ye.length>0){b&&te&&t.texStorage2D(e.TEXTURE_2D,he,Me,ye[0].width,ye[0].height);for(let Z=0,Y=ye.length;Z<Y;Z++)oe=ye[Z],b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe.width,oe.height,le,Le,oe.data):t.texImage2D(e.TEXTURE_2D,Z,Me,oe.width,oe.height,0,le,Le,oe.data);f.generateMipmaps=!1}else b?(te&&t.texStorage2D(e.TEXTURE_2D,he,Me,ee.width,ee.height),ie&&Q(f,ee,le,Le)):t.texImage2D(e.TEXTURE_2D,0,Me,ee.width,ee.height,0,le,Le,ee.data);else if(f.isCompressedTexture)if(f.isCompressedArrayTexture){b&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,Me,ye[0].width,ye[0].height,ee.depth);for(let Z=0,Y=ye.length;Z<Y;Z++)if(oe=ye[Z],f.format!==wt)if(le!==null)if(b){if(ie)if(f.layerUpdates.size>0){const ge=rr(oe.width,oe.height,f.format,f.type);for(const De of f.layerUpdates){const je=oe.data.subarray(De*ge/oe.data.BYTES_PER_ELEMENT,(De+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,De,oe.width,oe.height,1,le,je)}f.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,le,oe.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Me,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?ie&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,oe.width,oe.height,ee.depth,le,Le,oe.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,Me,oe.width,oe.height,ee.depth,0,le,Le,oe.data)}else{b&&te&&t.texStorage2D(e.TEXTURE_2D,he,Me,ye[0].width,ye[0].height);for(let Z=0,Y=ye.length;Z<Y;Z++)oe=ye[Z],f.format!==wt?le!==null?b?ie&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,Me,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,oe.width,oe.height,le,Le,oe.data):t.texImage2D(e.TEXTURE_2D,Z,Me,oe.width,oe.height,0,le,Le,oe.data)}else if(f.isDataArrayTexture)if(b){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,he,Me,ee.width,ee.height,ee.depth),ie)if(f.layerUpdates.size>0){const Z=rr(ee.width,ee.height,f.format,f.type);for(const Y of f.layerUpdates){const ge=ee.data.subarray(Y*Z/ee.data.BYTES_PER_ELEMENT,(Y+1)*Z/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,ee.width,ee.height,1,le,Le,ge)}f.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,Le,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Me,ee.width,ee.height,ee.depth,0,le,Le,ee.data);else if(f.isData3DTexture)b?(te&&t.texStorage3D(e.TEXTURE_3D,he,Me,ee.width,ee.height,ee.depth),ie&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,Le,ee.data)):t.texImage3D(e.TEXTURE_3D,0,Me,ee.width,ee.height,ee.depth,0,le,Le,ee.data);else if(f.isFramebufferTexture){if(te)if(b)t.texStorage2D(e.TEXTURE_2D,he,Me,ee.width,ee.height);else{let Z=ee.width,Y=ee.height;for(let ge=0;ge<he;ge++)t.texImage2D(e.TEXTURE_2D,ge,Me,Z,Y,0,le,Le,null),Z>>=1,Y>>=1}}else if(ye.length>0){if(b&&te){const Z=at(ye[0]);t.texStorage2D(e.TEXTURE_2D,he,Me,Z.width,Z.height)}for(let Z=0,Y=ye.length;Z<Y;Z++)oe=ye[Z],b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,le,Le,oe):t.texImage2D(e.TEXTURE_2D,Z,Me,le,Le,oe);f.generateMipmaps=!1}else if(b){if(te){const Z=at(ee);t.texStorage2D(e.TEXTURE_2D,he,Me,Z.width,Z.height)}ie&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,le,Le,ee)}else t.texImage2D(e.TEXTURE_2D,0,Me,le,Le,ee);d(f)&&c(q),xe.__version=X.version,f.onUpdate&&f.onUpdate(f)}E.__version=f.version}function k(E,f,I){if(f.image.length!==6)return;const q=Ue(E,f),$=f.source;t.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+I);const X=i.get($);if($.version!==X.__version||q===!0){t.activeTexture(e.TEXTURE0+I);const xe=rt.getPrimaries(rt.workingColorSpace),ne=f.colorSpace===Zt?null:rt.getPrimaries(f.colorSpace),Se=f.colorSpace===Zt||xe===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,f.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,f.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,f.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const Te=f.isCompressedTexture||f.image[0].isCompressedTexture,ee=f.image[0]&&f.image[0].isDataTexture,le=[];for(let Y=0;Y<6;Y++)!Te&&!ee?le[Y]=A(f.image[Y],!0,a.maxCubemapSize):le[Y]=ee?f.image[Y].image:f.image[Y],le[Y]=ct(f,le[Y]);const Le=le[0],Me=r.convert(f.format,f.colorSpace),oe=r.convert(f.type),ye=R(f.internalFormat,Me,oe,f.colorSpace),b=f.isVideoTexture!==!0,te=X.__version===void 0||q===!0,ie=$.dataReady;let he=U(f,Le);Ne(e.TEXTURE_CUBE_MAP,f);let Z;if(Te){b&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,he,ye,Le.width,Le.height);for(let Y=0;Y<6;Y++){Z=le[Y].mipmaps;for(let ge=0;ge<Z.length;ge++){const De=Z[ge];f.format!==wt?Me!==null?b?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,De.width,De.height,Me,oe,De.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,ye,De.width,De.height,0,Me,oe,De.data)}}}else{if(Z=f.mipmaps,b&&te){Z.length>0&&he++;const Y=at(le[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,he,ye,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ee){b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,le[Y].width,le[Y].height,Me,oe,le[Y].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ye,le[Y].width,le[Y].height,0,Me,oe,le[Y].data);for(let ge=0;ge<Z.length;ge++){const je=Z[ge].image[Y].image;b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,je.width,je.height,Me,oe,je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,ye,je.width,je.height,0,Me,oe,je.data)}}else{b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Me,oe,le[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ye,Me,oe,le[Y]);for(let ge=0;ge<Z.length;ge++){const De=Z[ge];b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,Me,oe,De.image[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,ye,Me,oe,De.image[Y])}}}d(f)&&c(e.TEXTURE_CUBE_MAP),X.__version=$.version,f.onUpdate&&f.onUpdate(f)}E.__version=f.version}function se(E,f,I,q,$,X){const xe=r.convert(I.format,I.colorSpace),ne=r.convert(I.type),Se=R(I.internalFormat,xe,ne,I.colorSpace),Te=i.get(f),ee=i.get(I);if(ee.__renderTarget=f,!Te.__hasExternalTextures){const le=Math.max(1,f.width>>X),Le=Math.max(1,f.height>>X);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?t.texImage3D($,X,Se,le,Le,f.depth,0,xe,ne,null):t.texImage2D($,X,Se,le,Le,0,xe,ne,null)}t.bindFramebuffer(e.FRAMEBUFFER,E),ve(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,q,$,ee.__webglTexture,0,Je(f)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,q,$,ee.__webglTexture,X),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(E,f,I){if(e.bindRenderbuffer(e.RENDERBUFFER,E),f.depthBuffer){const q=f.depthTexture,$=q&&q.isDepthTexture?q.type:null,X=T(f.stencilBuffer,$),xe=f.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=Je(f);ve(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,X,f.width,f.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,X,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,X,f.width,f.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,E)}else{const q=f.textures;for(let $=0;$<q.length;$++){const X=q[$],xe=r.convert(X.format,X.colorSpace),ne=r.convert(X.type),Se=R(X.internalFormat,xe,ne,X.colorSpace),Te=Je(f);I&&ve(f)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te,Se,f.width,f.height):ve(f)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te,Se,f.width,f.height):e.renderbufferStorage(e.RENDERBUFFER,Se,f.width,f.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(E,f){if(f&&f.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,E),!(f.depthTexture&&f.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(f.depthTexture);q.__renderTarget=f,(!q.__webglTexture||f.depthTexture.image.width!==f.width||f.depthTexture.image.height!==f.height)&&(f.depthTexture.image.width=f.width,f.depthTexture.image.height=f.height,f.depthTexture.needsUpdate=!0),K(f.depthTexture,0);const $=q.__webglTexture,X=Je(f);if(f.depthTexture.format===ui)ve(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(f.depthTexture.format===Rn)ve(f)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,X):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ie(E){const f=i.get(E),I=E.isWebGLCubeRenderTarget===!0;if(f.__boundDepthTexture!==E.depthTexture){const q=E.depthTexture;if(f.__depthDisposeCallback&&f.__depthDisposeCallback(),q){const $=()=>{delete f.__boundDepthTexture,delete f.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),f.__depthDisposeCallback=$}f.__boundDepthTexture=q}if(E.depthTexture&&!f.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");const q=E.texture.mipmaps;q&&q.length>0?ue(f.__webglFramebuffer[0],E):ue(f.__webglFramebuffer,E)}else if(I){f.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[q]),f.__webglDepthbuffer[q]===void 0)f.__webglDepthbuffer[q]=e.createRenderbuffer(),Ee(f.__webglDepthbuffer[q],E,!1);else{const $=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=f.__webglDepthbuffer[q];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,X)}}else{const q=E.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,f.__webglFramebuffer),f.__webglDepthbuffer===void 0)f.__webglDepthbuffer=e.createRenderbuffer(),Ee(f.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=f.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,X)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ye(E,f,I){const q=i.get(E);f!==void 0&&se(q.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Ie(E)}function M(E){const f=E.texture,I=i.get(E),q=i.get(f);E.addEventListener("dispose",N);const $=E.textures,X=E.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(q.__webglTexture===void 0&&(q.__webglTexture=e.createTexture()),q.__version=f.version,o.memory.textures++),X){I.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(f.mipmaps&&f.mipmaps.length>0){I.__webglFramebuffer[ne]=[];for(let Se=0;Se<f.mipmaps.length;Se++)I.__webglFramebuffer[ne][Se]=e.createFramebuffer()}else I.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(f.mipmaps&&f.mipmaps.length>0){I.__webglFramebuffer=[];for(let ne=0;ne<f.mipmaps.length;ne++)I.__webglFramebuffer[ne]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(xe)for(let ne=0,Se=$.length;ne<Se;ne++){const Te=i.get($[ne]);Te.__webglTexture===void 0&&(Te.__webglTexture=e.createTexture(),o.memory.textures++)}if(E.samples>0&&ve(E)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){const Se=$[ne];I.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[ne]);const Te=r.convert(Se.format,Se.colorSpace),ee=r.convert(Se.type),le=R(Se.internalFormat,Te,ee,Se.colorSpace,E.isXRRenderTarget===!0),Le=Je(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,le,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,I.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),Ee(I.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),Ne(e.TEXTURE_CUBE_MAP,f);for(let ne=0;ne<6;ne++)if(f.mipmaps&&f.mipmaps.length>0)for(let Se=0;Se<f.mipmaps.length;Se++)se(I.__webglFramebuffer[ne][Se],E,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Se);else se(I.__webglFramebuffer[ne],E,f,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);d(f)&&c(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ne=0,Se=$.length;ne<Se;ne++){const Te=$[ne],ee=i.get(Te);let le=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(le,ee.__webglTexture),Ne(le,Te),se(I.__webglFramebuffer,E,Te,e.COLOR_ATTACHMENT0+ne,le,0),d(Te)&&c(le)}t.unbindTexture()}else{let ne=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ne,q.__webglTexture),Ne(ne,f),f.mipmaps&&f.mipmaps.length>0)for(let Se=0;Se<f.mipmaps.length;Se++)se(I.__webglFramebuffer[Se],E,f,e.COLOR_ATTACHMENT0,ne,Se);else se(I.__webglFramebuffer,E,f,e.COLOR_ATTACHMENT0,ne,0);d(f)&&c(ne),t.unbindTexture()}E.depthBuffer&&Ie(E)}function $e(E){const f=E.textures;for(let I=0,q=f.length;I<q;I++){const $=f[I];if(d($)){const X=C(E),xe=i.get($).__webglTexture;t.bindTexture(X,xe),c(X),t.unbindTexture()}}}const Pe=[],be=[];function me(E){if(E.samples>0){if(ve(E)===!1){const f=E.textures,I=E.width,q=E.height;let $=e.COLOR_BUFFER_BIT;const X=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(E),ne=f.length>1;if(ne)for(let Te=0;Te<f.length;Te++)t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);const Se=E.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Te=0;Te<f.length;Te++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Te]);const ee=i.get(f[Te]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,I,q,0,0,I,q,$,e.NEAREST),l===!0&&(Pe.length=0,be.length=0,Pe.push(e.COLOR_ATTACHMENT0+Te),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Pe.push(X),be.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let Te=0;Te<f.length;Te++){t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Te]);const ee=i.get(f[Te]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Te,e.TEXTURE_2D,ee,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const f=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[f])}}}function Je(E){return Math.min(a.maxSamples,E.samples)}function ve(E){const f=i.get(E);return E.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&f.__useRenderToTexture!==!1}function Oe(E){const f=o.render.frame;m.get(E)!==f&&(m.set(E,f),E.update())}function ct(E,f){const I=E.colorSpace,q=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||I!==mt&&I!==Zt&&(rt.getTransfer(I)===Qe?(q!==wt||$!==Yt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),f}function at(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(u.width=E.naturalWidth||E.width,u.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(u.width=E.displayWidth,u.height=E.displayHeight):(u.width=E.width,u.height=E.height),u}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=Ye,this.setupRenderTarget=M,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ve}function qu(e,n){function t(i,a=Zt){let r;const o=rt.getTransfer(a);if(i===Yt)return e.UNSIGNED_BYTE;if(i===Xr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===no)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===io)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ro)return e.BYTE;if(i===ao)return e.SHORT;if(i===Ln)return e.UNSIGNED_SHORT;if(i===Yr)return e.INT;if(i===hn)return e.UNSIGNED_INT;if(i===zt)return e.FLOAT;if(i===Pn)return e.HALF_FLOAT;if(i===oo)return e.ALPHA;if(i===so)return e.RGB;if(i===wt)return e.RGBA;if(i===ui)return e.DEPTH_COMPONENT;if(i===Rn)return e.DEPTH_STENCIL;if(i===co)return e.RED;if(i===$r)return e.RED_INTEGER;if(i===lo)return e.RG;if(i===jr)return e.RG_INTEGER;if(i===Zr)return e.RGBA_INTEGER;if(i===On||i===Fn||i===Bn||i===Hn)if(o===Qe)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===On)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===On)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ri||i===bi||i===Ci||i===Li)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ri)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ci)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Li)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wi||i===Pi||i===Di)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wi||i===Pi)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Di)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ui||i===Ii||i===yi||i===Ni||i===Oi||i===Fi||i===Bi||i===Hi||i===Gi||i===Vi||i===ki||i===zi||i===Wi||i===Xi)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ui)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ii)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ni)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ki)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xi)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ki||i===qi||i===Yi)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Ki)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qi)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$i||i===ji||i===Zi||i===Qi)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===$i)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ji)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qi)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Yu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$u=`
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

}`;class ju{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new qr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Ut({vertexShader:Yu,fragmentShader:$u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zu extends Ra{constructor(n,t){super();const i=this;let a=null,r=1,o=null,s="local-floor",l=1,u=null,m=null,p=null,v=null,S=null,L=null;const A=typeof XRWebGLBinding<"u",d=new ju,c={},C=t.getContextAttributes();let R=null,T=null;const U=[],w=[],N=new nt;let y=null;const g=new un;g.viewport=new dt;const _=new un;_.viewport=new dt;const x=[g,_],F=new ba;let V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let k=U[O];return k===void 0&&(k=new Nn,U[O]=k),k.getTargetRaySpace()},this.getControllerGrip=function(O){let k=U[O];return k===void 0&&(k=new Nn,U[O]=k),k.getGripSpace()},this.getHand=function(O){let k=U[O];return k===void 0&&(k=new Nn,U[O]=k),k.getHandSpace()};function K(O){const k=w.indexOf(O.inputSource);if(k===-1)return;const se=U[k];se!==void 0&&(se.update(O.inputSource,O.frame,u||o),se.dispatchEvent({type:O.type,data:O.inputSource}))}function z(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",j);for(let O=0;O<U.length;O++){const k=w[O];k!==null&&(w[O]=null,U[O].disconnect(k))}V=null,W=null,d.reset();for(const O in c)delete c[O];n.setRenderTarget(R),S=null,v=null,p=null,a=null,T=null,Q.stop(),i.isPresenting=!1,n.setPixelRatio(y),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(O){u=O},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return L},this.getSession=function(){return a},this.setSession=async function(O){if(a=O,a!==null){if(R=n.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",z),a.addEventListener("inputsourceschange",j),C.xrCompatible!==!0&&await t.makeXRCompatible(),y=n.getPixelRatio(),n.getSize(N),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ee=null,ue=null;C.depth&&(ue=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=C.stencil?Rn:ui,Ee=C.stencil?pn:hn);const Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};p=this.getBinding(),v=p.createProjectionLayer(Ie),a.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),T=new qt(v.textureWidth,v.textureHeight,{format:wt,type:Yt,depthTexture:new Hr(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:C.stencil,colorSpace:n.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const se={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};S=new XRWebGLLayer(a,t,se),a.updateRenderState({baseLayer:S}),n.setPixelRatio(1),n.setSize(S.framebufferWidth,S.framebufferHeight,!1),T=new qt(S.framebufferWidth,S.framebufferHeight,{format:wt,type:Yt,colorSpace:n.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await a.requestReferenceSpace(s),Q.setContext(a),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(O){for(let k=0;k<O.removed.length;k++){const se=O.removed[k],Ee=w.indexOf(se);Ee>=0&&(w[Ee]=null,U[Ee].disconnect(se))}for(let k=0;k<O.added.length;k++){const se=O.added[k];let Ee=w.indexOf(se);if(Ee===-1){for(let Ie=0;Ie<U.length;Ie++)if(Ie>=w.length){w.push(se),Ee=Ie;break}else if(w[Ie]===null){w[Ie]=se,Ee=Ie;break}if(Ee===-1)break}const ue=U[Ee];ue&&ue.connect(se)}}const G=new Ge,ae=new Ge;function fe(O,k,se){G.setFromMatrixPosition(k.matrixWorld),ae.setFromMatrixPosition(se.matrixWorld);const Ee=G.distanceTo(ae),ue=k.projectionMatrix.elements,Ie=se.projectionMatrix.elements,Ye=ue[14]/(ue[10]-1),M=ue[14]/(ue[10]+1),$e=(ue[9]+1)/ue[5],Pe=(ue[9]-1)/ue[5],be=(ue[8]-1)/ue[0],me=(Ie[8]+1)/Ie[0],Je=Ye*be,ve=Ye*me,Oe=Ee/(-be+me),ct=Oe*-be;if(k.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ct),O.translateZ(Oe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ue[10]===-1)O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const at=Ye+Oe,E=M+Oe,f=Je-ct,I=ve+(Ee-ct),q=$e*M/E*at,$=Pe*M/E*at;O.projectionMatrix.makePerspective(f,I,q,$,at,E),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function pe(O,k){k===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(k.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(a===null)return;let k=O.near,se=O.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(se=d.depthFar)),F.near=_.near=g.near=k,F.far=_.far=g.far=se,(V!==F.near||W!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,W=F.far),F.layers.mask=O.layers.mask|6,g.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;const Ee=O.parent,ue=F.cameras;pe(F,Ee);for(let Ie=0;Ie<ue.length;Ie++)pe(ue[Ie],Ee);ue.length===2?fe(F,g,_):F.projectionMatrix.copy(g.projectionMatrix),Ne(O,F,Ee)};function Ne(O,k,se){se===null?O.matrix.copy(k.matrixWorld):(O.matrix.copy(se.matrixWorld),O.matrix.invert(),O.matrix.multiply(k.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ca*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(v===null&&S===null))return l},this.setFoveation=function(O){l=O,v!==null&&(v.fixedFoveation=O),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=O)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(O){return c[O]};let Ue=null;function We(O,k){if(m=k.getViewerPose(u||o),L=k,m!==null){const se=m.views;S!==null&&(n.setRenderTargetFramebuffer(T,S.framebuffer),n.setRenderTarget(T));let Ee=!1;se.length!==F.cameras.length&&(F.cameras.length=0,Ee=!0);for(let M=0;M<se.length;M++){const $e=se[M];let Pe=null;if(S!==null)Pe=S.getViewport($e);else{const me=p.getViewSubImage(v,$e);Pe=me.viewport,M===0&&(n.setRenderTargetTextures(T,me.colorTexture,me.depthStencilTexture),n.setRenderTarget(T))}let be=x[M];be===void 0&&(be=new un,be.layers.enable(M),be.viewport=new dt,x[M]=be),be.matrix.fromArray($e.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray($e.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),M===0&&(F.matrix.copy(be.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ee===!0&&F.cameras.push(be)}const ue=a.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&A){p=i.getBinding();const M=p.getDepthInformation(se[0]);M&&M.isValid&&M.texture&&d.init(M,a.renderState)}if(ue&&ue.includes("camera-access")&&A){n.state.unbindTexture(),p=i.getBinding();for(let M=0;M<se.length;M++){const $e=se[M].camera;if($e){let Pe=c[$e];Pe||(Pe=new qr,c[$e]=Pe);const be=p.getCameraImage($e);Pe.sourceTexture=be}}}}for(let se=0;se<U.length;se++){const Ee=w[se],ue=U[se];Ee!==null&&ue!==void 0&&ue.update(Ee,k,u||o)}Ue&&Ue(O,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),L=null}const Q=new la;Q.setAnimationLoop(We),this.setAnimationLoop=function(O){Ue=O},this.dispose=function(){}}}const Bt=new ta,Qu=new Dt;function Ju(e,n){function t(d,c){d.matrixAutoUpdate===!0&&d.updateMatrix(),c.value.copy(d.matrix)}function i(d,c){c.color.getRGB(d.fogColor.value,Jr(e)),c.isFog?(d.fogNear.value=c.near,d.fogFar.value=c.far):c.isFogExp2&&(d.fogDensity.value=c.density)}function a(d,c,C,R,T){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(d,c):c.isMeshToonMaterial?(r(d,c),p(d,c)):c.isMeshPhongMaterial?(r(d,c),m(d,c)):c.isMeshStandardMaterial?(r(d,c),v(d,c),c.isMeshPhysicalMaterial&&S(d,c,T)):c.isMeshMatcapMaterial?(r(d,c),L(d,c)):c.isMeshDepthMaterial?r(d,c):c.isMeshDistanceMaterial?(r(d,c),A(d,c)):c.isMeshNormalMaterial?r(d,c):c.isLineBasicMaterial?(o(d,c),c.isLineDashedMaterial&&s(d,c)):c.isPointsMaterial?l(d,c,C,R):c.isSpriteMaterial?u(d,c):c.isShadowMaterial?(d.color.value.copy(c.color),d.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(d,c){d.opacity.value=c.opacity,c.color&&d.diffuse.value.copy(c.color),c.emissive&&d.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.bumpMap&&(d.bumpMap.value=c.bumpMap,t(c.bumpMap,d.bumpMapTransform),d.bumpScale.value=c.bumpScale,c.side===Et&&(d.bumpScale.value*=-1)),c.normalMap&&(d.normalMap.value=c.normalMap,t(c.normalMap,d.normalMapTransform),d.normalScale.value.copy(c.normalScale),c.side===Et&&d.normalScale.value.negate()),c.displacementMap&&(d.displacementMap.value=c.displacementMap,t(c.displacementMap,d.displacementMapTransform),d.displacementScale.value=c.displacementScale,d.displacementBias.value=c.displacementBias),c.emissiveMap&&(d.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,d.emissiveMapTransform)),c.specularMap&&(d.specularMap.value=c.specularMap,t(c.specularMap,d.specularMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest);const C=n.get(c),R=C.envMap,T=C.envMapRotation;R&&(d.envMap.value=R,Bt.copy(T),Bt.x*=-1,Bt.y*=-1,Bt.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Bt.y*=-1,Bt.z*=-1),d.envMapRotation.value.setFromMatrix4(Qu.makeRotationFromEuler(Bt)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=c.reflectivity,d.ior.value=c.ior,d.refractionRatio.value=c.refractionRatio),c.lightMap&&(d.lightMap.value=c.lightMap,d.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,d.lightMapTransform)),c.aoMap&&(d.aoMap.value=c.aoMap,d.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,d.aoMapTransform))}function o(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform))}function s(d,c){d.dashSize.value=c.dashSize,d.totalSize.value=c.dashSize+c.gapSize,d.scale.value=c.scale}function l(d,c,C,R){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.size.value=c.size*C,d.scale.value=R*.5,c.map&&(d.map.value=c.map,t(c.map,d.uvTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function u(d,c){d.diffuse.value.copy(c.color),d.opacity.value=c.opacity,d.rotation.value=c.rotation,c.map&&(d.map.value=c.map,t(c.map,d.mapTransform)),c.alphaMap&&(d.alphaMap.value=c.alphaMap,t(c.alphaMap,d.alphaMapTransform)),c.alphaTest>0&&(d.alphaTest.value=c.alphaTest)}function m(d,c){d.specular.value.copy(c.specular),d.shininess.value=Math.max(c.shininess,1e-4)}function p(d,c){c.gradientMap&&(d.gradientMap.value=c.gradientMap)}function v(d,c){d.metalness.value=c.metalness,c.metalnessMap&&(d.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,d.metalnessMapTransform)),d.roughness.value=c.roughness,c.roughnessMap&&(d.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,d.roughnessMapTransform)),c.envMap&&(d.envMapIntensity.value=c.envMapIntensity)}function S(d,c,C){d.ior.value=c.ior,c.sheen>0&&(d.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),d.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(d.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,d.sheenColorMapTransform)),c.sheenRoughnessMap&&(d.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,d.sheenRoughnessMapTransform))),c.clearcoat>0&&(d.clearcoat.value=c.clearcoat,d.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(d.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,d.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(d.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Et&&d.clearcoatNormalScale.value.negate())),c.dispersion>0&&(d.dispersion.value=c.dispersion),c.iridescence>0&&(d.iridescence.value=c.iridescence,d.iridescenceIOR.value=c.iridescenceIOR,d.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(d.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,d.iridescenceMapTransform)),c.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),c.transmission>0&&(d.transmission.value=c.transmission,d.transmissionSamplerMap.value=C.texture,d.transmissionSamplerSize.value.set(C.width,C.height),c.transmissionMap&&(d.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,d.transmissionMapTransform)),d.thickness.value=c.thickness,c.thicknessMap&&(d.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=c.attenuationDistance,d.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(d.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(d.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=c.specularIntensity,d.specularColor.value.copy(c.specularColor),c.specularColorMap&&(d.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,d.specularColorMapTransform)),c.specularIntensityMap&&(d.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,d.specularIntensityMapTransform))}function L(d,c){c.matcap&&(d.matcap.value=c.matcap)}function A(d,c){const C=n.get(c).light;d.referencePosition.value.setFromMatrixPosition(C.matrixWorld),d.nearDistance.value=C.shadow.camera.near,d.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function ed(e,n,t,i){let a={},r={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,R){const T=R.program;i.uniformBlockBinding(C,T)}function u(C,R){let T=a[C.id];T===void 0&&(L(C),T=m(C),a[C.id]=T,C.addEventListener("dispose",d));const U=R.program;i.updateUBOMapping(C,U);const w=n.render.frame;r[C.id]!==w&&(v(C),r[C.id]=w)}function m(C){const R=p();C.__bindingPointIndex=R;const T=e.createBuffer(),U=C.__size,w=C.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,R,T),T}function p(){for(let C=0;C<s;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const R=a[C.id],T=C.uniforms,U=C.__cache;e.bindBuffer(e.UNIFORM_BUFFER,R);for(let w=0,N=T.length;w<N;w++){const y=Array.isArray(T[w])?T[w]:[T[w]];for(let g=0,_=y.length;g<_;g++){const x=y[g];if(S(x,w,g,U)===!0){const F=x.__offset,V=Array.isArray(x.value)?x.value:[x.value];let W=0;for(let K=0;K<V.length;K++){const z=V[K],j=A(z);typeof z=="number"||typeof z=="boolean"?(x.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,F+W,x.__data)):z.isMatrix3?(x.__data[0]=z.elements[0],x.__data[1]=z.elements[1],x.__data[2]=z.elements[2],x.__data[3]=0,x.__data[4]=z.elements[3],x.__data[5]=z.elements[4],x.__data[6]=z.elements[5],x.__data[7]=0,x.__data[8]=z.elements[6],x.__data[9]=z.elements[7],x.__data[10]=z.elements[8],x.__data[11]=0):(z.toArray(x.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,x.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(C,R,T,U){const w=C.value,N=R+"_"+T;if(U[N]===void 0)return typeof w=="number"||typeof w=="boolean"?U[N]=w:U[N]=w.clone(),!0;{const y=U[N];if(typeof w=="number"||typeof w=="boolean"){if(y!==w)return U[N]=w,!0}else if(y.equals(w)===!1)return y.copy(w),!0}return!1}function L(C){const R=C.uniforms;let T=0;const U=16;for(let N=0,y=R.length;N<y;N++){const g=Array.isArray(R[N])?R[N]:[R[N]];for(let _=0,x=g.length;_<x;_++){const F=g[_],V=Array.isArray(F.value)?F.value:[F.value];for(let W=0,K=V.length;W<K;W++){const z=V[W],j=A(z),G=T%U,ae=G%j.boundary,fe=G+ae;T+=ae,fe!==0&&U-fe<j.storage&&(T+=U-fe),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=j.storage}}}const w=T%U;return w>0&&(T+=U-w),C.__size=T,C.__cache={},this}function A(C){const R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function d(C){const R=C.target;R.removeEventListener("dispose",d);const T=o.indexOf(R.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(a[R.id]),delete a[R.id],delete r[R.id]}function c(){for(const C in a)e.deleteBuffer(a[C]);o=[],a={},r={}}return{bind:l,update:u,dispose:c}}class td{constructor(n={}){const{canvas:t=Ma(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:v=!1}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=o;const L=new Uint32Array(4),A=new Int32Array(4);let d=null,c=null;const C=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let U=!1;this._outputColorSpace=tn;let w=0,N=0,y=null,g=-1,_=null;const x=new dt,F=new dt;let V=null;const W=new ze(0);let K=0,z=t.width,j=t.height,G=1,ae=null,fe=null;const pe=new dt(0,0,z,j),Ne=new dt(0,0,z,j);let Ue=!1;const We=new Br;let Q=!1,O=!1;const k=new Dt,se=new Ge,Ee=new dt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Ye(){return y===null?G:1}let M=i;function $e(h,P){return t.getContext(h,P)}try{const h={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:m,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Z,!1),M===null){const P="webgl2";if(M=$e(P,h),M===null)throw $e(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(h){throw console.error("THREE.WebGLRenderer: "+h.message),h}let Pe,be,me,Je,ve,Oe,ct,at,E,f,I,q,$,X,xe,ne,Se,Te,ee,le,Le,Me,oe,ye;function b(){Pe=new uf(M),Pe.init(),Me=new qu(M,Pe),be=new rf(M,Pe,n,Me),me=new Xu(M,Pe),be.reversedDepthBuffer&&v&&me.buffers.depth.setReversed(!0),Je=new hf(M),ve=new Uu,Oe=new Ku(M,Pe,me,ve,be,Me,Je),ct=new of(T),at=new ff(T),E=new Es(M),oe=new tf(M,E),f=new df(M,E,Je,oe),I=new _f(M,f,E,Je),ee=new mf(M,be,Oe),ne=new af(ve),q=new Du(T,ct,at,Pe,be,oe,ne),$=new Ju(T,ve),X=new yu,xe=new Gu(Pe),Te=new ef(T,ct,at,me,I,S,l),Se=new zu(T,I,be),ye=new ed(M,Je,be,me),le=new nf(M,Pe,Je),Le=new pf(M,Pe,Je),Je.programs=q.programs,T.capabilities=be,T.extensions=Pe,T.properties=ve,T.renderLists=X,T.shadowMap=Se,T.state=me,T.info=Je}b();const te=new Zu(T,M);this.xr=te,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const h=Pe.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){const h=Pe.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(h){h!==void 0&&(G=h,this.setSize(z,j,!1))},this.getSize=function(h){return h.set(z,j)},this.setSize=function(h,P,B=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=h,j=P,t.width=Math.floor(h*G),t.height=Math.floor(P*G),B===!0&&(t.style.width=h+"px",t.style.height=P+"px"),this.setViewport(0,0,h,P)},this.getDrawingBufferSize=function(h){return h.set(z*G,j*G).floor()},this.setDrawingBufferSize=function(h,P,B){z=h,j=P,G=B,t.width=Math.floor(h*B),t.height=Math.floor(P*B),this.setViewport(0,0,h,P)},this.getCurrentViewport=function(h){return h.copy(x)},this.getViewport=function(h){return h.copy(pe)},this.setViewport=function(h,P,B,H){h.isVector4?pe.set(h.x,h.y,h.z,h.w):pe.set(h,P,B,H),me.viewport(x.copy(pe).multiplyScalar(G).round())},this.getScissor=function(h){return h.copy(Ne)},this.setScissor=function(h,P,B,H){h.isVector4?Ne.set(h.x,h.y,h.z,h.w):Ne.set(h,P,B,H),me.scissor(F.copy(Ne).multiplyScalar(G).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(h){me.setScissorTest(Ue=h)},this.setOpaqueSort=function(h){ae=h},this.setTransparentSort=function(h){fe=h},this.getClearColor=function(h){return h.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(h=!0,P=!0,B=!0){let H=0;if(h){let D=!1;if(y!==null){const J=y.texture.format;D=J===Zr||J===jr||J===$r}if(D){const J=y.texture.type,ce=J===Yt||J===hn||J===Ln||J===pn||J===Xr||J===Kr,_e=Te.getClearColor(),de=Te.getClearAlpha(),Ce=_e.r,we=_e.g,Ae=_e.b;ce?(L[0]=Ce,L[1]=we,L[2]=Ae,L[3]=de,M.clearBufferuiv(M.COLOR,0,L)):(A[0]=Ce,A[1]=we,A[2]=Ae,A[3]=de,M.clearBufferiv(M.COLOR,0,A))}else H|=M.COLOR_BUFFER_BIT}P&&(H|=M.DEPTH_BUFFER_BIT),B&&(H|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),Te.dispose(),X.dispose(),xe.dispose(),ve.dispose(),ct.dispose(),at.dispose(),I.dispose(),oe.dispose(),ye.dispose(),q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Tt),te.removeEventListener("sessionend",vi),Nt.stop()};function ie(h){h.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const h=Je.autoReset,P=Se.enabled,B=Se.autoUpdate,H=Se.needsUpdate,D=Se.type;b(),Je.autoReset=h,Se.enabled=P,Se.autoUpdate=B,Se.needsUpdate=H,Se.type=D}function Z(h){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function Y(h){const P=h.target;P.removeEventListener("dispose",Y),ge(P)}function ge(h){De(h),ve.remove(h)}function De(h){const P=ve.get(h).programs;P!==void 0&&(P.forEach(function(B){q.releaseProgram(B)}),h.isShaderMaterial&&q.releaseShaderCache(h))}this.renderBufferDirect=function(h,P,B,H,D,J){P===null&&(P=ue);const ce=D.isMesh&&D.matrixWorld.determinant()<0,_e=_a(h,P,B,H,D);me.setMaterial(H,ce);let de=B.index,Ce=1;if(H.wireframe===!0){if(de=f.getWireframeAttribute(B),de===void 0)return;Ce=2}const we=B.drawRange,Ae=B.attributes.position;let He=we.start*Ce,Ke=(we.start+we.count)*Ce;J!==null&&(He=Math.max(He,J.start*Ce),Ke=Math.min(Ke,(J.start+J.count)*Ce)),de!==null?(He=Math.max(He,0),Ke=Math.min(Ke,de.count)):Ae!=null&&(He=Math.max(He,0),Ke=Math.min(Ke,Ae.count));const it=Ke-He;if(it<0||it===1/0)return;oe.setup(D,H,_e,B,de);let Ze,qe=le;if(de!==null&&(Ze=E.get(de),qe=Le,qe.setIndex(Ze)),D.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*Ye()),qe.setMode(M.LINES)):qe.setMode(M.TRIANGLES);else if(D.isLine){let Re=H.linewidth;Re===void 0&&(Re=1),me.setLineWidth(Re*Ye()),D.isLineSegments?qe.setMode(M.LINES):D.isLineLoop?qe.setMode(M.LINE_LOOP):qe.setMode(M.LINE_STRIP)}else D.isPoints?qe.setMode(M.POINTS):D.isSprite&&qe.setMode(M.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Re=D._multiDrawStarts,et=D._multiDrawCounts,Ve=D._multiDrawCount,pt=de?E.get(de).bytesPerElement:1,$t=ve.get(H).currentProgram.getUniforms();for(let ht=0;ht<Ve;ht++)$t.setValue(M,"_gl_DrawID",ht),qe.render(Re[ht]/pt,et[ht])}else if(D.isInstancedMesh)qe.renderInstances(He,it,D.count);else if(B.isInstancedBufferGeometry){const Re=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,et=Math.min(B.instanceCount,Re);qe.renderInstances(He,it,et)}else qe.render(He,it)};function je(h,P,B){h.transparent===!0&&h.side===St&&h.forceSinglePass===!1?(h.side=Et,h.needsUpdate=!0,gn(h,P,B),h.side=nn,h.needsUpdate=!0,gn(h,P,B),h.side=St):gn(h,P,B)}this.compile=function(h,P,B=null){B===null&&(B=h),c=xe.get(B),c.init(P),R.push(c),B.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),h!==B&&h.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),c.setupLights();const H=new Set;return h.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const J=D.material;if(J)if(Array.isArray(J))for(let ce=0;ce<J.length;ce++){const _e=J[ce];je(_e,B,D),H.add(_e)}else je(J,B,D),H.add(J)}),c=R.pop(),H},this.compileAsync=function(h,P,B=null){const H=this.compile(h,P,B);return new Promise(D=>{function J(){if(H.forEach(function(ce){ve.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){D(h);return}setTimeout(J,10)}Pe.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Xe=null;function bt(h){Xe&&Xe(h)}function Tt(){Nt.stop()}function vi(){Nt.start()}const Nt=new la;Nt.setAnimationLoop(bt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(h){Xe=h,te.setAnimationLoop(h),h===null?Nt.stop():Nt.start()},te.addEventListener("sessionstart",Tt),te.addEventListener("sessionend",vi),this.render=function(h,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),h.isScene===!0&&h.onBeforeRender(T,h,P,y),c=xe.get(h,R.length),c.init(P),R.push(c),k.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),We.setFromProjectionMatrix(k,Ai,P.reversedDepth),O=this.localClippingEnabled,Q=ne.init(this.clippingPlanes,O),d=X.get(h,C.length),d.init(),C.push(d),te.enabled===!0&&te.isPresenting===!0){const J=T.xr.getDepthSensingMesh();J!==null&&In(J,P,-1/0,T.sortObjects)}In(h,P,0,T.sortObjects),d.finish(),T.sortObjects===!0&&d.sort(ae,fe),Ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ie&&Te.addToRenderList(d,h),this.info.render.frame++,Q===!0&&ne.beginShadows();const B=c.state.shadowsArray;Se.render(B,h,P),Q===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=d.opaque,D=d.transmissive;if(c.setupLights(),P.isArrayCamera){const J=P.cameras;if(D.length>0)for(let ce=0,_e=J.length;ce<_e;ce++){const de=J[ce];Si(H,D,h,de)}Ie&&Te.render(h);for(let ce=0,_e=J.length;ce<_e;ce++){const de=J[ce];Ei(d,h,de,de.viewport)}}else D.length>0&&Si(H,D,h,P),Ie&&Te.render(h),Ei(d,h,P);y!==null&&N===0&&(Oe.updateMultisampleRenderTarget(y),Oe.updateRenderTargetMipmap(y)),h.isScene===!0&&h.onAfterRender(T,h,P),oe.resetDefaultState(),g=-1,_=null,R.pop(),R.length>0?(c=R[R.length-1],Q===!0&&ne.setGlobalState(T.clippingPlanes,c.state.camera)):c=null,C.pop(),C.length>0?d=C[C.length-1]:d=null};function In(h,P,B,H){if(h.visible===!1)return;if(h.layers.test(P.layers)){if(h.isGroup)B=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(P);else if(h.isLight)c.pushLight(h),h.castShadow&&c.pushShadow(h);else if(h.isSprite){if(!h.frustumCulled||We.intersectsSprite(h)){H&&Ee.setFromMatrixPosition(h.matrixWorld).applyMatrix4(k);const ce=I.update(h),_e=h.material;_e.visible&&d.push(h,ce,_e,B,Ee.z,null)}}else if((h.isMesh||h.isLine||h.isPoints)&&(!h.frustumCulled||We.intersectsObject(h))){const ce=I.update(h),_e=h.material;if(H&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Ee.copy(h.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ee.copy(ce.boundingSphere.center)),Ee.applyMatrix4(h.matrixWorld).applyMatrix4(k)),Array.isArray(_e)){const de=ce.groups;for(let Ce=0,we=de.length;Ce<we;Ce++){const Ae=de[Ce],He=_e[Ae.materialIndex];He&&He.visible&&d.push(h,ce,He,B,Ee.z,Ae)}}else _e.visible&&d.push(h,ce,_e,B,Ee.z,null)}}const J=h.children;for(let ce=0,_e=J.length;ce<_e;ce++)In(J[ce],P,B,H)}function Ei(h,P,B,H){const D=h.opaque,J=h.transmissive,ce=h.transparent;c.setupLightsView(B),Q===!0&&ne.setGlobalState(T.clippingPlanes,B),H&&me.viewport(x.copy(H)),D.length>0&&_n(D,P,B),J.length>0&&_n(J,P,B),ce.length>0&&_n(ce,P,B),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Si(h,P,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[H.id]===void 0&&(c.state.transmissionRenderTarget[H.id]=new qt(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Pn:Yt,minFilter:kt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const J=c.state.transmissionRenderTarget[H.id],ce=H.viewport||x;J.setSize(ce.z*T.transmissionResolutionScale,ce.w*T.transmissionResolutionScale);const _e=T.getRenderTarget(),de=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(J),T.getClearColor(W),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),Ie&&Te.render(B);const we=T.toneMapping;T.toneMapping=yt;const Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),c.setupLightsView(H),Q===!0&&ne.setGlobalState(T.clippingPlanes,H),_n(h,B,H),Oe.updateMultisampleRenderTarget(J),Oe.updateRenderTargetMipmap(J),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ke=0,it=P.length;Ke<it;Ke++){const Ze=P[Ke],qe=Ze.object,Re=Ze.geometry,et=Ze.material,Ve=Ze.group;if(et.side===St&&qe.layers.test(H.layers)){const pt=et.side;et.side=Et,et.needsUpdate=!0,Ti(qe,B,H,Re,et,Ve),et.side=pt,et.needsUpdate=!0,He=!0}}He===!0&&(Oe.updateMultisampleRenderTarget(J),Oe.updateRenderTargetMipmap(J))}T.setRenderTarget(_e,de,Ce),T.setClearColor(W,K),Ae!==void 0&&(H.viewport=Ae),T.toneMapping=we}function _n(h,P,B){const H=P.isScene===!0?P.overrideMaterial:null;for(let D=0,J=h.length;D<J;D++){const ce=h[D],_e=ce.object,de=ce.geometry,Ce=ce.group;let we=ce.material;we.allowOverride===!0&&H!==null&&(we=H),_e.layers.test(B.layers)&&Ti(_e,P,B,de,we,Ce)}}function Ti(h,P,B,H,D,J){h.onBeforeRender(T,P,B,H,D,J),h.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),D.onBeforeRender(T,P,B,H,h,J),D.transparent===!0&&D.side===St&&D.forceSinglePass===!1?(D.side=Et,D.needsUpdate=!0,T.renderBufferDirect(B,P,H,D,h,J),D.side=nn,D.needsUpdate=!0,T.renderBufferDirect(B,P,H,D,h,J),D.side=St):T.renderBufferDirect(B,P,H,D,h,J),h.onAfterRender(T,P,B,H,D,J)}function gn(h,P,B){P.isScene!==!0&&(P=ue);const H=ve.get(h),D=c.state.lights,J=c.state.shadowsArray,ce=D.state.version,_e=q.getParameters(h,D.state,J,P,B),de=q.getProgramCacheKey(_e);let Ce=H.programs;H.environment=h.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(h.isMeshStandardMaterial?at:ct).get(h.envMap||H.environment),H.envMapRotation=H.environment!==null&&h.envMap===null?P.environmentRotation:h.envMapRotation,Ce===void 0&&(h.addEventListener("dispose",Y),Ce=new Map,H.programs=Ce);let we=Ce.get(de);if(we!==void 0){if(H.currentProgram===we&&H.lightsStateVersion===ce)return xi(h,_e),we}else _e.uniforms=q.getUniforms(h),h.onBeforeCompile(_e,T),we=q.acquireProgram(_e,de),Ce.set(de,we),H.uniforms=_e.uniforms;const Ae=H.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(Ae.clippingPlanes=ne.uniform),xi(h,_e),H.needsLights=va(h),H.lightsStateVersion=ce,H.needsLights&&(Ae.ambientLightColor.value=D.state.ambient,Ae.lightProbe.value=D.state.probe,Ae.directionalLights.value=D.state.directional,Ae.directionalLightShadows.value=D.state.directionalShadow,Ae.spotLights.value=D.state.spot,Ae.spotLightShadows.value=D.state.spotShadow,Ae.rectAreaLights.value=D.state.rectArea,Ae.ltc_1.value=D.state.rectAreaLTC1,Ae.ltc_2.value=D.state.rectAreaLTC2,Ae.pointLights.value=D.state.point,Ae.pointLightShadows.value=D.state.pointShadow,Ae.hemisphereLights.value=D.state.hemi,Ae.directionalShadowMap.value=D.state.directionalShadowMap,Ae.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ae.spotShadowMap.value=D.state.spotShadowMap,Ae.spotLightMatrix.value=D.state.spotLightMatrix,Ae.spotLightMap.value=D.state.spotLightMap,Ae.pointShadowMap.value=D.state.pointShadowMap,Ae.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=we,H.uniformsList=null,we}function Mi(h){if(h.uniformsList===null){const P=h.currentProgram.getUniforms();h.uniformsList=An.seqWithValue(P.seq,h.uniforms)}return h.uniformsList}function xi(h,P){const B=ve.get(h);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function _a(h,P,B,H,D){P.isScene!==!0&&(P=ue),Oe.resetTextureUnits();const J=P.fog,ce=H.isMeshStandardMaterial?P.environment:null,_e=y===null?T.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:mt,de=(H.isMeshStandardMaterial?at:ct).get(H.envMap||ce),Ce=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,we=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!B.morphAttributes.position,He=!!B.morphAttributes.normal,Ke=!!B.morphAttributes.color;let it=yt;H.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(it=T.toneMapping);const Ze=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,qe=Ze!==void 0?Ze.length:0,Re=ve.get(H),et=c.state.lights;if(Q===!0&&(O===!0||h!==_)){const lt=h===_&&H.id===g;ne.setState(H,h,lt)}let Ve=!1;H.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==et.state.version||Re.outputColorSpace!==_e||D.isBatchedMesh&&Re.batching===!1||!D.isBatchedMesh&&Re.batching===!0||D.isBatchedMesh&&Re.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Re.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Re.instancing===!1||!D.isInstancedMesh&&Re.instancing===!0||D.isSkinnedMesh&&Re.skinning===!1||!D.isSkinnedMesh&&Re.skinning===!0||D.isInstancedMesh&&Re.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Re.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Re.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Re.instancingMorph===!1&&D.morphTexture!==null||Re.envMap!==de||H.fog===!0&&Re.fog!==J||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==we||Re.morphTargets!==Ae||Re.morphNormals!==He||Re.morphColors!==Ke||Re.toneMapping!==it||Re.morphTargetsCount!==qe)&&(Ve=!0):(Ve=!0,Re.__version=H.version);let pt=Re.currentProgram;Ve===!0&&(pt=gn(H,P,D));let $t=!1,ht=!1,on=!1;const tt=pt.getUniforms(),_t=Re.uniforms;if(me.useProgram(pt.program)&&($t=!0,ht=!0,on=!0),H.id!==g&&(g=H.id,ht=!0),$t||_!==h){me.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),tt.setValue(M,"projectionMatrix",h.projectionMatrix),tt.setValue(M,"viewMatrix",h.matrixWorldInverse);const ft=tt.map.cameraPosition;ft!==void 0&&ft.setValue(M,se.setFromMatrixPosition(h.matrixWorld)),be.logarithmicDepthBuffer&&tt.setValue(M,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(M,"isOrthographic",h.isOrthographicCamera===!0),_!==h&&(_=h,ht=!0,on=!0)}if(D.isSkinnedMesh){tt.setOptional(M,D,"bindMatrix"),tt.setOptional(M,D,"bindMatrixInverse");const lt=D.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),tt.setValue(M,"boneTexture",lt.boneTexture,Oe))}D.isBatchedMesh&&(tt.setOptional(M,D,"batchingTexture"),tt.setValue(M,"batchingTexture",D._matricesTexture,Oe),tt.setOptional(M,D,"batchingIdTexture"),tt.setValue(M,"batchingIdTexture",D._indirectTexture,Oe),tt.setOptional(M,D,"batchingColorTexture"),D._colorsTexture!==null&&tt.setValue(M,"batchingColorTexture",D._colorsTexture,Oe));const gt=B.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&ee.update(D,B,pt),(ht||Re.receiveShadow!==D.receiveShadow)&&(Re.receiveShadow=D.receiveShadow,tt.setValue(M,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_t.envMap.value=de,_t.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(_t.envMapIntensity.value=P.environmentIntensity),ht&&(tt.setValue(M,"toneMappingExposure",T.toneMappingExposure),Re.needsLights&&ga(_t,on),J&&H.fog===!0&&$.refreshFogUniforms(_t,J),$.refreshMaterialUniforms(_t,H,G,j,c.state.transmissionRenderTarget[h.id]),An.upload(M,Mi(Re),_t,Oe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(An.upload(M,Mi(Re),_t,Oe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(M,"center",D.center),tt.setValue(M,"modelViewMatrix",D.modelViewMatrix),tt.setValue(M,"normalMatrix",D.normalMatrix),tt.setValue(M,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const lt=H.uniformsGroups;for(let ft=0,yn=lt.length;ft<yn;ft++){const Ot=lt[ft];ye.update(Ot,pt),ye.bind(Ot,pt)}}return pt}function ga(h,P){h.ambientLightColor.needsUpdate=P,h.lightProbe.needsUpdate=P,h.directionalLights.needsUpdate=P,h.directionalLightShadows.needsUpdate=P,h.pointLights.needsUpdate=P,h.pointLightShadows.needsUpdate=P,h.spotLights.needsUpdate=P,h.spotLightShadows.needsUpdate=P,h.rectAreaLights.needsUpdate=P,h.hemisphereLights.needsUpdate=P}function va(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(h,P,B){const H=ve.get(h);H.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ve.get(h.texture).__webglTexture=P,ve.get(h.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:B,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,P){const B=ve.get(h);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0};const Ea=M.createFramebuffer();this.setRenderTarget=function(h,P=0,B=0){y=h,w=P,N=B;let H=!0,D=null,J=!1,ce=!1;if(h){const de=ve.get(h);if(de.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(M.FRAMEBUFFER,null),H=!1;else if(de.__webglFramebuffer===void 0)Oe.setupRenderTarget(h);else if(de.__hasExternalTextures)Oe.rebindTextures(h,ve.get(h.texture).__webglTexture,ve.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){const Ae=h.depthTexture;if(de.__boundDepthTexture!==Ae){if(Ae!==null&&ve.has(Ae)&&(h.width!==Ae.image.width||h.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(h)}}const Ce=h.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ce=!0);const we=ve.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(we[P])?D=we[P][B]:D=we[P],J=!0):h.samples>0&&Oe.useMultisampledRTT(h)===!1?D=ve.get(h).__webglMultisampledFramebuffer:Array.isArray(we)?D=we[B]:D=we,x.copy(h.viewport),F.copy(h.scissor),V=h.scissorTest}else x.copy(pe).multiplyScalar(G).floor(),F.copy(Ne).multiplyScalar(G).floor(),V=Ue;if(B!==0&&(D=Ea),me.bindFramebuffer(M.FRAMEBUFFER,D)&&H&&me.drawBuffers(h,D),me.viewport(x),me.scissor(F),me.setScissorTest(V),J){const de=ve.get(h.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,B)}else if(ce){const de=P;for(let Ce=0;Ce<h.textures.length;Ce++){const we=ve.get(h.textures[Ce]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ce,we.__webglTexture,B,de)}}else if(h!==null&&B!==0){const de=ve.get(h.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,de.__webglTexture,B)}g=-1},this.readRenderTargetPixels=function(h,P,B,H,D,J,ce,_e=0){if(!(h&&h.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=ve.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de){me.bindFramebuffer(M.FRAMEBUFFER,de);try{const Ce=h.textures[_e],we=Ce.format,Ae=Ce.type;if(!be.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=h.width-H&&B>=0&&B<=h.height-D&&(h.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+_e),M.readPixels(P,B,H,D,Me.convert(we),Me.convert(Ae),J))}finally{const Ce=y!==null?ve.get(y).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(h,P,B,H,D,J,ce,_e=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=ve.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&ce!==void 0&&(de=de[ce]),de)if(P>=0&&P<=h.width-H&&B>=0&&B<=h.height-D){me.bindFramebuffer(M.FRAMEBUFFER,de);const Ce=h.textures[_e],we=Ce.format,Ae=Ce.type;if(!be.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,He),M.bufferData(M.PIXEL_PACK_BUFFER,J.byteLength,M.STREAM_READ),h.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+_e),M.readPixels(P,B,H,D,Me.convert(we),Me.convert(Ae),0);const Ke=y!==null?ve.get(y).__webglFramebuffer:null;me.bindFramebuffer(M.FRAMEBUFFER,Ke);const it=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Aa(M,it,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,He),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,J),M.deleteBuffer(He),M.deleteSync(it),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,P=null,B=0){const H=Math.pow(2,-B),D=Math.floor(h.image.width*H),J=Math.floor(h.image.height*H),ce=P!==null?P.x:0,_e=P!==null?P.y:0;Oe.setTexture2D(h,0),M.copyTexSubImage2D(M.TEXTURE_2D,B,0,0,ce,_e,D,J),me.unbindTexture()};const Sa=M.createFramebuffer(),Ta=M.createFramebuffer();this.copyTextureToTexture=function(h,P,B=null,H=null,D=0,J=null){J===null&&(D!==0?(jn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=D,D=0):J=0);let ce,_e,de,Ce,we,Ae,He,Ke,it;const Ze=h.isCompressedTexture?h.mipmaps[J]:h.image;if(B!==null)ce=B.max.x-B.min.x,_e=B.max.y-B.min.y,de=B.isBox3?B.max.z-B.min.z:1,Ce=B.min.x,we=B.min.y,Ae=B.isBox3?B.min.z:0;else{const gt=Math.pow(2,-D);ce=Math.floor(Ze.width*gt),_e=Math.floor(Ze.height*gt),h.isDataArrayTexture?de=Ze.depth:h.isData3DTexture?de=Math.floor(Ze.depth*gt):de=1,Ce=0,we=0,Ae=0}H!==null?(He=H.x,Ke=H.y,it=H.z):(He=0,Ke=0,it=0);const qe=Me.convert(P.format),Re=Me.convert(P.type);let et;P.isData3DTexture?(Oe.setTexture3D(P,0),et=M.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Oe.setTexture2DArray(P,0),et=M.TEXTURE_2D_ARRAY):(Oe.setTexture2D(P,0),et=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,P.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,P.unpackAlignment);const Ve=M.getParameter(M.UNPACK_ROW_LENGTH),pt=M.getParameter(M.UNPACK_IMAGE_HEIGHT),$t=M.getParameter(M.UNPACK_SKIP_PIXELS),ht=M.getParameter(M.UNPACK_SKIP_ROWS),on=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ze.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ze.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ce),M.pixelStorei(M.UNPACK_SKIP_ROWS,we),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ae);const tt=h.isDataArrayTexture||h.isData3DTexture,_t=P.isDataArrayTexture||P.isData3DTexture;if(h.isDepthTexture){const gt=ve.get(h),lt=ve.get(P),ft=ve.get(gt.__renderTarget),yn=ve.get(lt.__renderTarget);me.bindFramebuffer(M.READ_FRAMEBUFFER,ft.__webglFramebuffer),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Ot=0;Ot<de;Ot++)tt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ve.get(h).__webglTexture,D,Ae+Ot),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ve.get(P).__webglTexture,J,it+Ot)),M.blitFramebuffer(Ce,we,ce,_e,He,Ke,ce,_e,M.DEPTH_BUFFER_BIT,M.NEAREST);me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(D!==0||h.isRenderTargetTexture||ve.has(h)){const gt=ve.get(h),lt=ve.get(P);me.bindFramebuffer(M.READ_FRAMEBUFFER,Sa),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ta);for(let ft=0;ft<de;ft++)tt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,gt.__webglTexture,D,Ae+ft):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,gt.__webglTexture,D),_t?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,lt.__webglTexture,J,it+ft):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,lt.__webglTexture,J),D!==0?M.blitFramebuffer(Ce,we,ce,_e,He,Ke,ce,_e,M.COLOR_BUFFER_BIT,M.NEAREST):_t?M.copyTexSubImage3D(et,J,He,Ke,it+ft,Ce,we,ce,_e):M.copyTexSubImage2D(et,J,He,Ke,Ce,we,ce,_e);me.bindFramebuffer(M.READ_FRAMEBUFFER,null),me.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else _t?h.isDataTexture||h.isData3DTexture?M.texSubImage3D(et,J,He,Ke,it,ce,_e,de,qe,Re,Ze.data):P.isCompressedArrayTexture?M.compressedTexSubImage3D(et,J,He,Ke,it,ce,_e,de,qe,Ze.data):M.texSubImage3D(et,J,He,Ke,it,ce,_e,de,qe,Re,Ze):h.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,J,He,Ke,ce,_e,qe,Re,Ze.data):h.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,J,He,Ke,Ze.width,Ze.height,qe,Ze.data):M.texSubImage2D(M.TEXTURE_2D,J,He,Ke,ce,_e,qe,Re,Ze);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ve),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,pt),M.pixelStorei(M.UNPACK_SKIP_PIXELS,$t),M.pixelStorei(M.UNPACK_SKIP_ROWS,ht),M.pixelStorei(M.UNPACK_SKIP_IMAGES,on),J===0&&P.generateMipmaps&&M.generateMipmap(et),me.unbindTexture()},this.initRenderTarget=function(h){ve.get(h).__webglFramebuffer===void 0&&Oe.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?Oe.setTextureCube(h,0):h.isData3DTexture?Oe.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?Oe.setTexture2DArray(h,0):Oe.setTexture2D(h,0),me.unbindTexture()},this.resetState=function(){w=0,N=0,y=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}function Ir(e,n){if(n===Bo)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===si||n===ia){let t=e.getIndex();if(t===null){const o=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)o.push(l);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,a=[];if(n===si)for(let o=1;o<=i;o++)a.push(t.getX(0)),a.push(t.getX(o)),a.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(a.push(t.getX(o)),a.push(t.getX(o+1)),a.push(t.getX(o+2))):(a.push(t.getX(o+2)),a.push(t.getX(o+1)),a.push(t.getX(o)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=e.clone();return r.setIndex(a),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}class nd extends Ho{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Td(t)})}load(n,t,i,a){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=dn.extractUrlBase(n);o=dn.resolveURL(u,this.path)}else o=dn.extractUrlBase(n);this.manager.itemStart(n);const s=function(u){a?a(u):console.error(u),r.manager.itemError(n),r.manager.itemEnd(n)},l=new ra(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(u){try{r.parse(u,o,function(m){t(m),r.manager.itemEnd(n)},s)}catch(m){s(m)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,a){let r;const o={},s={},l=new TextDecoder;if(typeof n=="string")r=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===ha){try{o[Be.KHR_BINARY_GLTF]=new Md(n)}catch(p){a&&a(p);return}r=JSON.parse(o[Be.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(n));else r=n;if(r.asset===void 0||r.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new Nd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let m=0;m<this.pluginCallbacks.length;m++){const p=this.pluginCallbacks[m](u);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[p.name]=p,o[p.name]=!0}if(r.extensionsUsed)for(let m=0;m<r.extensionsUsed.length;++m){const p=r.extensionsUsed[m],v=r.extensionsRequired||[];switch(p){case Be.KHR_MATERIALS_UNLIT:o[p]=new ad;break;case Be.KHR_DRACO_MESH_COMPRESSION:o[p]=new xd(r,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:o[p]=new Ad;break;case Be.KHR_MESH_QUANTIZATION:o[p]=new Rd;break;default:v.indexOf(p)>=0&&s[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}u.setExtensions(o),u.setPlugins(s),u.parse(i,a)}parseAsync(n,t){const i=this;return new Promise(function(a,r){i.parse(n,t,a,r)})}}function id(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rd{constructor(n){this.parser=n,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,a=t.length;i<a;i++){const r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let a=t.cache.get(i);if(a)return a;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[n];let u;const m=new ze(16777215);l.color!==void 0&&m.setRGB(l.color[0],l.color[1],l.color[2],mt);const p=l.range!==void 0?l.range:0;switch(l.type){case"directional":u=new ko(m),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Vo(m),u.distance=p;break;case"spot":u=new Go(m),u.distance=p,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,u.angle=l.spot.outerConeAngle,u.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return u.position.set(0,0,0),Mt(u,l),l.intensity!==void 0&&(u.intensity=l.intensity),u.name=t.createUniqueName(l.name||"light_"+n),a=Promise.resolve(u),t.cache.add(i,a),a}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,r=i.json.nodes[n],s=(r.extensions&&r.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(t.cache,s,l)})}}class ad{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(n,t,i){const a=[];n.color=new ze(1,1,1),n.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],mt),n.opacity=o[3]}r.baseColorTexture!==void 0&&a.push(i.assignTexture(n,"map",r.baseColorTexture,tn))}return Promise.all(a)}}class od{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const a=this.parser.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=a.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class sd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const s=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(s,s)}return Promise.all(r)}}class cd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const a=this.parser.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=a.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ld{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class fd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=a.extensions[this.name];if(o.sheenColorFactor!==void 0){const s=o.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],mt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,tn)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class ud{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class dd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const s=o.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(s[0],s[1],s[2],mt),Promise.all(r)}}class pd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const a=this.parser.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=a.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class hd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const s=o.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(s[0],s[1],s[2],mt),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,tn)),Promise.all(r)}}class md{constructor(n){this.parser=n,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class _d{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Rt}extendMaterialParams(n,t){const i=this.parser,a=i.json.materials[n];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const r=[],o=a.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class gd{constructor(n){this.parser=n,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,a=i.textures[n];if(!a.extensions||!a.extensions[this.name])return null;const r=a.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,r.source,o)}}class vd{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],s=a.images[o.source];let l=i.textureLoader;if(s.uri){const u=i.options.manager.getHandler(s.uri);u!==null&&(l=u)}return i.loadTextureImage(n,o.source,l)}}class Ed{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,a=i.json,r=a.textures[n];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],s=a.images[o.source];let l=i.textureLoader;if(s.uri){const u=i.options.manager.getHandler(s.uri);u!==null&&(l=u)}return i.loadTextureImage(n,o.source,l)}}class Sd{constructor(n){this.name=Be.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],r=this.parser.getDependency("buffer",a.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){const l=a.byteOffset||0,u=a.byteLength||0,m=a.count,p=a.byteStride,v=new Uint8Array(s,l,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(m,p,v,a.mode,a.filter).then(function(S){return S.buffer}):o.ready.then(function(){const S=new ArrayBuffer(m*p);return o.decodeGltfBuffer(new Uint8Array(S),m,p,v,a.mode,a.filter),S})})}else return null}}class Td{constructor(n){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=t.meshes[i.mesh];for(const u of a.primitives)if(u.mode!==vt.TRIANGLES&&u.mode!==vt.TRIANGLE_STRIP&&u.mode!==vt.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],l={};for(const u in o)s.push(this.parser.getDependency("accessor",o[u]).then(m=>(l[u]=m,l[u])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(u=>{const m=u.pop(),p=m.isGroup?m.children:[m],v=u[0].count,S=[];for(const L of p){const A=new Dt,d=new Ge,c=new aa,C=new Ge(1,1,1),R=new zo(L.geometry,L.material,v);for(let T=0;T<v;T++)l.TRANSLATION&&d.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&c.fromBufferAttribute(l.ROTATION,T),l.SCALE&&C.fromBufferAttribute(l.SCALE,T),R.setMatrixAt(T,A.compose(d,c,C));for(const T in l)if(T==="_COLOR_0"){const U=l[T];R.instanceColor=new Wo(U.array,U.itemSize,U.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&L.geometry.setAttribute(T,l[T]);oa.prototype.copy.call(R,L),this.parser.assignFinalMaterial(R),S.push(R)}return m.isGroup?(m.clear(),m.add(...S),m):S[0]}))}}const ha="glTF",cn=12,yr={JSON:1313821514,BIN:5130562};class Md{constructor(n){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,cn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ha)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-cn,r=new DataView(n,cn);let o=0;for(;o<a;){const s=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===yr.JSON){const u=new Uint8Array(n,cn+o,s);this.content=i.decode(u)}else if(l===yr.BIN){const u=cn+o;this.body=n.slice(u,u+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xd{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,a=this.dracoLoader,r=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},l={},u={};for(const m in o){const p=li[m]||m.toLowerCase();s[p]=o[m]}for(const m in n.attributes){const p=li[m]||m.toLowerCase();if(o[m]!==void 0){const v=i.accessors[n.attributes[m]],S=en[v.componentType];u[p]=S.name,l[p]=v.normalized===!0}}return t.getDependency("bufferView",r).then(function(m){return new Promise(function(p,v){a.decodeDracoFile(m,function(S){for(const L in S.attributes){const A=S.attributes[L],d=l[L];d!==void 0&&(A.normalized=d)}p(S)},s,u,mt,v)})})}}class Ad{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Rd{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}}class ma extends ss{constructor(n,t,i,a){super(n,t,i,a)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=n*a*3+a;for(let o=0;o!==a;o++)t[o]=i[r+o];return t}interpolate_(n,t,i,a){const r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=s*2,u=s*3,m=a-t,p=(i-t)/m,v=p*p,S=v*p,L=n*u,A=L-u,d=-2*S+3*v,c=S-v,C=1-d,R=c-v+p;for(let T=0;T!==s;T++){const U=o[A+T+s],w=o[A+T+l]*m,N=o[L+T+s],y=o[L+T]*m;r[T]=C*U+R*w+d*N+c*y}return r}}const bd=new aa;class Cd extends ma{interpolate_(n,t,i,a){const r=super.interpolate_(n,t,i,a);return bd.fromArray(r).normalize().toArray(r),r}}const vt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},en={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nr={9728:Wt,9729:Pt,9984:kr,9985:Tn,9986:ln,9987:kt},Or={33071:Vr,33648:Gr,10497:Cn},qn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},li={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},It={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ld={CUBICSPLINE:void 0,LINEAR:ca,STEP:as},Yn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wd(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new sa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:nn})),e.DefaultMaterial}function Ht(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Mt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Pd(e,n,t){let i=!1,a=!1,r=!1;for(let u=0,m=n.length;u<m;u++){const p=n[u];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(a=!0),p.COLOR_0!==void 0&&(r=!0),i&&a&&r)break}if(!i&&!a&&!r)return Promise.resolve(e);const o=[],s=[],l=[];for(let u=0,m=n.length;u<m;u++){const p=n[u];if(i){const v=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):e.attributes.position;o.push(v)}if(a){const v=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):e.attributes.normal;s.push(v)}if(r){const v=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):e.attributes.color;l.push(v)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l)]).then(function(u){const m=u[0],p=u[1],v=u[2];return i&&(e.morphAttributes.position=m),a&&(e.morphAttributes.normal=p),r&&(e.morphAttributes.color=v),e.morphTargetsRelative=!0,e})}function Dd(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,a=t.length;i<a;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ud(e){let n;const t=e.extensions&&e.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+$n(t.attributes):n=e.indices+":"+$n(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,a=e.targets.length;i<a;i++)n+=":"+$n(e.targets[i]);return n}function $n(e){let n="";const t=Object.keys(e).sort();for(let i=0,a=t.length;i<a;i++)n+=t[i]+":"+e[t[i]]+";";return n}function fi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Id(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yd=new Dt;class Nd{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new id,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,r=!1,o=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);a=i&&l?parseInt(l[1],10):-1,r=s.indexOf("Firefox")>-1,o=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||r&&o<98?this.textureLoader=new Xo(this.options.manager):this.textureLoader=new Ko(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ra(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,a=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][a.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:a.asset,parser:i,userData:{}};return Ht(r,s,a),Mt(s,a),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let a=0,r=t.length;a<r;a++){const o=t[a].joints;for(let s=0,l=o.length;s<l;s++)n[o[s]].isBone=!0}for(let a=0,r=n.length;a<r;a++){const o=n[a];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const a=i.clone(),r=(o,s)=>{const l=this.associations.get(o);l!=null&&this.associations.set(s,l);for(const[u,m]of o.children.entries())r(m,s.children[u])};return r(i,a),a.name+="_instance_"+n.uses[t]++,a}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const a=n(t[i]);if(a)return a}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let a=0;a<t.length;a++){const r=n(t[a]);r&&i.push(r)}return i}getDependency(n,t){const i=n+":"+t;let a=this.cache.get(i);if(!a){switch(n){case"scene":a=this.loadScene(t);break;case"node":a=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":a=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":a=this.loadAccessor(t);break;case"bufferView":a=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":a=this.loadBuffer(t);break;case"material":a=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":a=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":a=this.loadSkin(t);break;case"animation":a=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":a=this.loadCamera(t);break;default:if(a=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(n,t)}),!a)throw new Error("Unknown type: "+n);break}this.cache.add(i,a)}return a}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,a=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(a.map(function(r,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(r,o){i.load(dn.resolveURL(t.uri,a.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const a=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+a)})}loadAccessor(n){const t=this,i=this.json,a=this.json.accessors[n];if(a.bufferView===void 0&&a.sparse===void 0){const o=qn[a.type],s=en[a.componentType],l=a.normalized===!0,u=new s(a.count*o);return Promise.resolve(new Xt(u,o,l))}const r=[];return a.bufferView!==void 0?r.push(this.getDependency("bufferView",a.bufferView)):r.push(null),a.sparse!==void 0&&(r.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(r).then(function(o){const s=o[0],l=qn[a.type],u=en[a.componentType],m=u.BYTES_PER_ELEMENT,p=m*l,v=a.byteOffset||0,S=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,L=a.normalized===!0;let A,d;if(S&&S!==p){const c=Math.floor(v/S),C="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+c+":"+a.count;let R=t.cache.get(C);R||(A=new u(s,c*S,a.count*S/m),R=new qo(A,S/m),t.cache.add(C,R)),d=new os(R,l,v%S/m,L)}else s===null?A=new u(a.count*l):A=new u(s,v,a.count*l),d=new Xt(A,l,L);if(a.sparse!==void 0){const c=qn.SCALAR,C=en[a.sparse.indices.componentType],R=a.sparse.indices.byteOffset||0,T=a.sparse.values.byteOffset||0,U=new C(o[1],R,a.sparse.count*c),w=new u(o[2],T,a.sparse.count*l);s!==null&&(d=new Xt(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let N=0,y=U.length;N<y;N++){const g=U[N];if(d.setX(g,w[N*l]),l>=2&&d.setY(g,w[N*l+1]),l>=3&&d.setZ(g,w[N*l+2]),l>=4&&d.setW(g,w[N*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=L}return d})}loadTexture(n){const t=this.json,i=this.options,r=t.textures[n].source,o=t.images[r];let s=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(s=l)}return this.loadTextureImage(n,r,s)}loadTextureImage(n,t,i){const a=this,r=this.json,o=r.textures[n],s=r.images[t],l=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const u=this.loadImageSource(t,i).then(function(m){m.flipY=!1,m.name=o.name||s.name||"",m.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(m.name=s.uri);const v=(r.samplers||{})[o.sampler]||{};return m.magFilter=Nr[v.magFilter]||Pt,m.minFilter=Nr[v.minFilter]||kt,m.wrapS=Or[v.wrapS]||Cn,m.wrapT=Or[v.wrapT]||Cn,m.generateMipmaps=!m.isCompressedTexture&&m.minFilter!==Wt&&m.minFilter!==Pt,a.associations.set(m,{textures:n}),m}).catch(function(){return null});return this.textureCache[l]=u,u}loadImageSource(n,t){const i=this,a=this.json,r=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(p=>p.clone());const o=a.images[n],s=self.URL||self.webkitURL;let l=o.uri||"",u=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(p){u=!0;const v=new Blob([p],{type:o.mimeType});return l=s.createObjectURL(v),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const m=Promise.resolve(l).then(function(p){return new Promise(function(v,S){let L=v;t.isImageBitmapLoader===!0&&(L=function(A){const d=new oi(A);d.needsUpdate=!0,v(d)}),t.load(dn.resolveURL(p,r.path),L,void 0,S)})}).then(function(p){return u===!0&&s.revokeObjectURL(l),Mt(p,o),p.userData.mimeType=o.mimeType||Id(o.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),p});return this.sourceCache[n]=m,m}assignTexture(n,t,i,a){const r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[Be.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=r.associations.get(o);o=r.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),r.associations.set(o,l)}}return a!==void 0&&(o.colorSpace=a),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const a=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new Yo,Gn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new $o,Gn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(a||r||o){let s="ClonedMaterial:"+i.uuid+":";a&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),a&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return sa}loadMaterial(n){const t=this,i=this.json,a=this.extensions,r=i.materials[n];let o;const s={},l=r.extensions||{},u=[];if(l[Be.KHR_MATERIALS_UNLIT]){const p=a[Be.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),u.push(p.extendParams(s,r,t))}else{const p=r.pbrMetallicRoughness||{};if(s.color=new ze(1,1,1),s.opacity=1,Array.isArray(p.baseColorFactor)){const v=p.baseColorFactor;s.color.setRGB(v[0],v[1],v[2],mt),s.opacity=v[3]}p.baseColorTexture!==void 0&&u.push(t.assignTexture(s,"map",p.baseColorTexture,tn)),s.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,s.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(s,"metalnessMap",p.metallicRoughnessTexture)),u.push(t.assignTexture(s,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(n)}),u.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(n,s)})))}r.doubleSided===!0&&(s.side=St);const m=r.alphaMode||Yn.OPAQUE;if(m===Yn.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,m===Yn.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(u.push(t.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){const p=r.normalTexture.scale;s.normalScale.set(p,p)}if(r.occlusionTexture!==void 0&&o!==Qt&&(u.push(t.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){const p=r.emissiveFactor;s.emissive=new ze().setRGB(p[0],p[1],p[2],mt)}return r.emissiveTexture!==void 0&&o!==Qt&&u.push(t.assignTexture(s,"emissiveMap",r.emissiveTexture,tn)),Promise.all(u).then(function(){const p=new o(s);return r.name&&(p.name=r.name),Mt(p,r),t.associations.set(p,{materials:n}),r.extensions&&Ht(a,p,r),p})}createUniqueName(n){const t=jo.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,a=this.primitiveCache;function r(s){return i[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(l){return Fr(l,s,t)})}const o=[];for(let s=0,l=n.length;s<l;s++){const u=n[s],m=Ud(u),p=a[m];if(p)o.push(p.promise);else{let v;u.extensions&&u.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?v=r(u):v=Fr(new di,u,t),a[m]={primitive:u,promise:v},o.push(v)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,a=this.extensions,r=i.meshes[n],o=r.primitives,s=[];for(let l=0,u=o.length;l<u;l++){const m=o[l].material===void 0?wd(this.cache):this.getDependency("material",o[l].material);s.push(m)}return s.push(t.loadGeometries(o)),Promise.all(s).then(function(l){const u=l.slice(0,l.length-1),m=l[l.length-1],p=[];for(let S=0,L=m.length;S<L;S++){const A=m[S],d=o[S];let c;const C=u[S];if(d.mode===vt.TRIANGLES||d.mode===vt.TRIANGLE_STRIP||d.mode===vt.TRIANGLE_FAN||d.mode===void 0)c=r.isSkinnedMesh===!0?new Zo(A,C):new At(A,C),c.isSkinnedMesh===!0&&c.normalizeSkinWeights(),d.mode===vt.TRIANGLE_STRIP?c.geometry=Ir(c.geometry,ia):d.mode===vt.TRIANGLE_FAN&&(c.geometry=Ir(c.geometry,si));else if(d.mode===vt.LINES)c=new Qo(A,C);else if(d.mode===vt.LINE_STRIP)c=new Jo(A,C);else if(d.mode===vt.LINE_LOOP)c=new es(A,C);else if(d.mode===vt.POINTS)c=new ts(A,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(c.geometry.morphAttributes).length>0&&Dd(c,r),c.name=t.createUniqueName(r.name||"mesh_"+n),Mt(c,r),d.extensions&&Ht(a,c,d),t.assignFinalMaterial(c),p.push(c)}for(let S=0,L=p.length;S<L;S++)t.associations.set(p[S],{meshes:n,primitives:S});if(p.length===1)return r.extensions&&Ht(a,p[0],r),p[0];const v=new xn;r.extensions&&Ht(a,v,r),t.associations.set(v,{meshes:n});for(let S=0,L=p.length;S<L;S++)v.add(p[S]);return v})}loadCamera(n){let t;const i=this.json.cameras[n],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new un(Lt.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(t=new hi(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Mt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let a=0,r=t.joints.length;a<r;a++)i.push(this._loadNodeShallow(t.joints[a]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const r=a.pop(),o=a,s=[],l=[];for(let u=0,m=o.length;u<m;u++){const p=o[u];if(p){s.push(p);const v=new Dt;r!==null&&v.fromArray(r.array,u*16),l.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new ns(s,l)})}loadAnimation(n){const t=this.json,i=this,a=t.animations[n],r=a.name?a.name:"animation_"+n,o=[],s=[],l=[],u=[],m=[];for(let p=0,v=a.channels.length;p<v;p++){const S=a.channels[p],L=a.samplers[S.sampler],A=S.target,d=A.node,c=a.parameters!==void 0?a.parameters[L.input]:L.input,C=a.parameters!==void 0?a.parameters[L.output]:L.output;A.node!==void 0&&(o.push(this.getDependency("node",d)),s.push(this.getDependency("accessor",c)),l.push(this.getDependency("accessor",C)),u.push(L),m.push(A))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l),Promise.all(u),Promise.all(m)]).then(function(p){const v=p[0],S=p[1],L=p[2],A=p[3],d=p[4],c=[];for(let R=0,T=v.length;R<T;R++){const U=v[R],w=S[R],N=L[R],y=A[R],g=d[R];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();const _=i._createAnimationTracks(U,w,N,y,g);if(_)for(let x=0;x<_.length;x++)c.push(_[x])}const C=new is(r,void 0,c);return Mt(C,a),C})}createNodeMesh(n){const t=this.json,i=this,a=t.nodes[n];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(r){const o=i._getNodeRef(i.meshCache,a.mesh,r);return a.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let l=0,u=a.weights.length;l<u;l++)s.morphTargetInfluences[l]=a.weights[l]}),o})}loadNode(n){const t=this.json,i=this,a=t.nodes[n],r=i._loadNodeShallow(n),o=[],s=a.children||[];for(let u=0,m=s.length;u<m;u++)o.push(i.getDependency("node",s[u]));const l=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([r,Promise.all(o),l]).then(function(u){const m=u[0],p=u[1],v=u[2];v!==null&&m.traverse(function(S){S.isSkinnedMesh&&S.bind(v,yd)});for(let S=0,L=p.length;S<L;S++)m.add(p[S]);return m})}_loadNodeShallow(n){const t=this.json,i=this.extensions,a=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const r=t.nodes[n],o=r.name?a.createUniqueName(r.name):"",s=[],l=a._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(n)});return l&&s.push(l),r.camera!==void 0&&s.push(a.getDependency("camera",r.camera).then(function(u){return a._getNodeRef(a.cameraCache,r.camera,u)})),a._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(n)}).forEach(function(u){s.push(u)}),this.nodeCache[n]=Promise.all(s).then(function(u){let m;if(r.isBone===!0?m=new rs:u.length>1?m=new xn:u.length===1?m=u[0]:m=new oa,m!==u[0])for(let p=0,v=u.length;p<v;p++)m.add(u[p]);if(r.name&&(m.userData.name=r.name,m.name=o),Mt(m,r),r.extensions&&Ht(i,m,r),r.matrix!==void 0){const p=new Dt;p.fromArray(r.matrix),m.applyMatrix4(p)}else r.translation!==void 0&&m.position.fromArray(r.translation),r.rotation!==void 0&&m.quaternion.fromArray(r.rotation),r.scale!==void 0&&m.scale.fromArray(r.scale);if(!a.associations.has(m))a.associations.set(m,{});else if(r.mesh!==void 0&&a.meshCache.refs[r.mesh]>1){const p=a.associations.get(m);a.associations.set(m,{...p})}return a.associations.get(m).nodes=n,m}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],a=this,r=new xn;i.name&&(r.name=a.createUniqueName(i.name)),Mt(r,i),i.extensions&&Ht(t,r,i);const o=i.nodes||[],s=[];for(let l=0,u=o.length;l<u;l++)s.push(a.getDependency("node",o[l]));return Promise.all(s).then(function(l){for(let m=0,p=l.length;m<p;m++)r.add(l[m]);const u=m=>{const p=new Map;for(const[v,S]of a.associations)(v instanceof Gn||v instanceof oi)&&p.set(v,S);return m.traverse(v=>{const S=a.associations.get(v);S!=null&&p.set(v,S)}),p};return a.associations=u(r),r})}_createAnimationTracks(n,t,i,a,r){const o=[],s=n.name?n.name:n.uuid,l=[];It[r.path]===It.weights?n.traverse(function(v){v.morphTargetInfluences&&l.push(v.name?v.name:v.uuid)}):l.push(s);let u;switch(It[r.path]){case It.weights:u=sr;break;case It.rotation:u=cr;break;case It.translation:case It.scale:u=or;break;default:switch(i.itemSize){case 1:u=sr;break;case 2:case 3:default:u=or;break}break}const m=a.interpolation!==void 0?Ld[a.interpolation]:ca,p=this._getArrayFromAccessor(i);for(let v=0,S=l.length;v<S;v++){const L=new u(l[v]+"."+It[r.path],t.array,p,m);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(L),o.push(L)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=fi(t.constructor),a=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)a[r]=t[r]*i;t=a}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const a=this instanceof cr?Cd:ma;return new a(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Od(e,n,t){const i=n.attributes,a=new mi;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],l=s.min,u=s.max;if(l!==void 0&&u!==void 0){if(a.set(new Ge(l[0],l[1],l[2]),new Ge(u[0],u[1],u[2])),s.normalized){const m=fi(en[s.componentType]);a.min.multiplyScalar(m),a.max.multiplyScalar(m)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=n.targets;if(r!==void 0){const s=new Ge,l=new Ge;for(let u=0,m=r.length;u<m;u++){const p=r[u];if(p.POSITION!==void 0){const v=t.json.accessors[p.POSITION],S=v.min,L=v.max;if(S!==void 0&&L!==void 0){if(l.setX(Math.max(Math.abs(S[0]),Math.abs(L[0]))),l.setY(Math.max(Math.abs(S[1]),Math.abs(L[1]))),l.setZ(Math.max(Math.abs(S[2]),Math.abs(L[2]))),v.normalized){const A=fi(en[v.componentType]);l.multiplyScalar(A)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(s)}e.boundingBox=a;const o=new cs;a.getCenter(o.center),o.radius=a.min.distanceTo(a.max)/2,e.boundingSphere=o}function Fr(e,n,t){const i=n.attributes,a=[];function r(o,s){return t.getDependency("accessor",o).then(function(l){e.setAttribute(s,l)})}for(const o in i){const s=li[o]||o.toLowerCase();s in e.attributes||a.push(r(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});a.push(o)}return rt.workingColorSpace!==mt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Mt(e,n),Od(e,n,t),Promise.all(a).then(function(){return n.targets!==void 0?Pd(e,n.targets,t):e})}const gi={tablet:{cover:[333,760,392],portrait:[127,685,219],tilt:[32,11,-11],lineup:[181,230,175]},onigiri:{cover:[343,504,229],portrait:[66,329,118],tilt:[11,28,-14],lineup:[1236,194,96]},cupcake:{cover:[866,419,263],portrait:[313,301,152],tilt:[6,-33,-25],lineup:[22,185,102]},cone:{cover:[214,327,517],portrait:[106,203,232],tilt:[37,-24,23],lineup:[1101,152,141]},milk:{cover:[1090,289,344],portrait:[324,155,174],tilt:[-24,41,19],lineup:[1379,135,78]},pen:{cover:[934,69,134],portrait:[206,110,88],tilt:[-43,0,-48],lineup:[293,176,12]},burger:{cover:[186,736,340],portrait:[96,609,174],tilt:[15,-10,7],lineup:[901,175,161]},headphones:{cover:[634,723,424],portrait:[211,642,238],tilt:[14,53,-8],lineup:[463,182,166]},waveblocker:{cover:[994,679,481],portrait:[287,555,215],tilt:[51,-139,-34],lineup:[678,156,176]}},wn={milk:{tilt:[28,-18,32],wide:[520,350,372],narrow:[264,348,196]},tablet:{tilt:[52,0,-30],wide:[1060,14,450],narrow:[310,32,215]},onigiri:{tilt:[22,40,27],wide:[47,176,256],narrow:[55,176,131]},cupcake:{tilt:[14,-26,12],wide:[298,157,309],narrow:[160,72,141]},waveblocker:{tilt:[12,24,176],wide:[634,106,487],narrow:[83,61,216]},pen:{tilt:[-38,0,109],wide:[1164,111,238],narrow:[318,70,125]},burger:{tilt:[-24,17,-36],wide:[276,429,427],narrow:[85,367,189]},headphones:{tilt:[32,47,-5],wide:[912,377,492],narrow:[204,233,267]},cone:{tilt:[-16,14,-32],wide:[1215,315,576],narrow:[342,376,241]}};function Fd(e,n,t,i){const{cover:a,portrait:r,lineup:o}=gi[e];if(n==="preview")return[t/2,i/2,.84*Math.min(t,i)];if(n==="lineup")return o.map(A=>A*t/1400);if(n==="banner"){if(t<i)return wn[e].narrow.map(C=>C*t/400);const[A,d,c]=wn[e].wide;return[A*t/1400,d*i/525,c*i/525]}if(t/i<1.1){const[A,d,c]=r,C=Math.min(t/400,i/635);return[A*t/400,d*i/800,c*C]}const[s,l,u]=a,m=t/1250,p=i/900,v=Math.min(m,m*.46+p*.54),S=Math.max(0,v-p)*u/2,L=e==="cone"||e==="pen"?S:l>600?-S*.84:0;return[s*m,l*p+L,u*v]}function Bd(e,n,t,i){const a=i==="banner",r=Math.min(n,t),o=new mi,s=new nt,l=new nt,u=.28;let m=!1,p=0,v=1;const S=e.map(({pivot:y,size:g},_)=>{const x=_*2.7,F=1+.16*Math.cos(x)-.3*g/r,V=r*((a?.024:.014)+.004*Math.cos(x));return{pivot:y,phase:x,lightness:F,cruise:V,center:new nt(y.position.x,y.position.y),velocity:new nt(Math.cos(x+1),Math.sin(x+1)).multiplyScalar(V),tilt:new nt,angle:0,spin:0,curl:.18*Math.sin(x),wall:{x:!1,y:!1},radius:r*.29+g*.42,contact:g*.35,bob:Math.min(g*.02,t*.006),drag:.46+.07*Math.sin(x)}}),L=[],A=new nt;for(const[y,g]of S.entries())for(const _ of S.slice(y+1)){const x=Math.min(g.contact+_.contact,g.center.distanceTo(_.center)*.95);L.push({a:g,b:_,distance:x,touching:!1,share:g.lightness/(g.lightness+_.lightness)})}function d(y,g){s.set(Lt.clamp(y,0,n),Lt.clamp(g,0,t))}function c(y,g){d(y,g),m=!0,p=u;const _=Math.random()*Math.PI*2;for(const x of S){const F=Math.sin(x.phase+_);x.curl=.33*F,x.spin=x.spin*.25+(F<0?-1:1)*(1.8+3*Math.abs(F)),x.velocity.multiplyScalar(.32)}}function C(y,g){d(y,g),m=!0}function R(){if(a&&m)for(const{center:y,velocity:g}of S)A.subVectors(y,s).normalize(),g.addScaledVector(A,r*.28*(1-v));m=!1}function T(y,g,_,x,F){const V=Math.hypot(_,x);if(!V)return;const W=_/V,K=x/V,z=V/(r*Math.max(F,.002)),j=Math.min(V,.5*r)*(.17+.84*z/(z+1.3));for(const G of S){const{pivot:ae,radius:fe,velocity:pe,lightness:Ne}=G,Ue=ae.position.x-y,We=ae.position.y-g,Q=Lt.clamp(-Ue*W-We*K,0,V),O=(Ue+W*Q)/fe,k=(We+K*Q)/fe,se=Math.exp(-O*O-k*k),Ee=j*Ne*(.045+.955*se),ue=Math.max(pe.length(),r*.31);pe.x+=Ee*(W+.58*O),pe.y+=Ee*(K+.58*k),pe.clampLength(0,ue);const Ie=W*k-K*O+.32*(K-W);G.spin+=2*Ee*Ie/r}}function U(y,g){for(const _ of L){const{a:x,b:F,distance:V,share:W}=_;A.subVectors(F.center,x.center);const K=A.length(),z=V*v;if(K>z+2&&(_.touching=!1),K>=z||!K)continue;A.divideScalar(K);const j=(z-K)*(1-Math.exp(-16*y));x.center.addScaledVector(A,-W*j),F.center.addScaledVector(A,(1-W)*j);const G=x.velocity.dot(A)-F.velocity.dot(A);if(G<=0)continue;const ae=(g?1.35:1.8)*G;if(x.velocity.addScaledVector(A,-W*ae),F.velocity.addScaledVector(A,(1-W)*ae),!_.touching){const fe=A.cross(x.velocity)-A.cross(F.velocity),pe=Math.min(g?.32:1.6,2.4*G/r)*(fe<0?-1:1);x.spin+=pe*W,F.spin-=pe*(1-W),_.touching=!0}}}function w(y,g){const _=m||p>0,x=m&&p<=0,F=p>0?.22:m?.53:1;v=Lt.lerp(v,F,1-Math.exp(-20*y));for(const V of S){const{center:W,velocity:K,drag:z,phase:j,cruise:G}=V;if(_){const ae=s.x-W.x,fe=s.y-W.y,pe=(a?11:p>0?110:46)*V.lightness,Ne=V.curl+.12*Math.sin(j+g*4);K.x+=(ae-Ne*fe)*pe*y,K.y+=(fe+Ne*ae)*pe*y,K.multiplyScalar(Math.exp(-4.2*y))}else{const ae=K.length(),fe=z+2.4*Math.max(0,ae/r-.31),pe=Lt.lerp(ae,G,1-Math.exp(-fe*y));ae?K.setLength(pe):K.set(pe*Math.cos(j),pe*Math.sin(j)),K.rotateAround(l,.24*Math.sin(g*.54+j)*y)}W.addScaledVector(K,y)}p=Math.max(0,p-y),U(y,x);for(const V of S){const{pivot:W,center:K,velocity:z,tilt:j,bob:G,phase:ae}=V;j.lerp(z,1-Math.exp(-4*y)).clampLength(0,1.3*r),V.spin=Lt.clamp(V.spin,-6,6)*Math.exp(-1.4*y),V.angle+=V.spin*y;const fe=g?Math.sin(g*.63+ae):0,{position:pe,rotation:Ne}=W;pe.x=K.x,pe.y=K.y+fe*G,Ne.set(-.4*j.y/r,fe*.022+.4*j.x/r,fe*.014+V.angle),a?o.set(pe,pe):o.setFromObject(W,!0);for(const Ue of["x","y"]){const We=Ue==="x"?n:t,Q=Math.max(0,2-o.min[Ue])+Math.min(0,We-2-o.max[Ue]);if(o.min[Ue]>4&&o.max[Ue]<We-4&&(V.wall[Ue]=!1),!!Q&&(pe[Ue]+=Q,K[Ue]+=Q,z[Ue]*Q<0)){const O=z[Ue]/r;if(z[Ue]*=x?-.4:-.88,!V.wall[Ue]){const k=x?.28:1.4;V.spin+=Lt.clamp(O*(Ue==="x"?-1.55:1.55),-k,k),V.wall[Ue]=!0}}}}}function N(y,g){const _=Math.max(1,Math.ceil(y*120)),x=y/_;for(let F=0;F<_;F++)w(x,g-(_-F-1)*x)}return{disturb:T,press:c,aim:d,attract:C,release:R,advance:N}}const Hd=`varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Gd=`varying vec3 vNormal;
uniform float haze;

void main() {
  // Some of the source props have inward-facing triangles.
  vec3 normal = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 light = normalize(vec3(.77, .64, -.32));
  float diffuse = smoothstep(-.08, .93, dot(normal, light));
  float grazing = pow(1.0 - max(normal.z, 0.0), 4.0);
  float chalk = .765 + diffuse * .235 + grazing * .014;
  gl_FragColor = vec4(vec3(mix(chalk, .935, haze)), 1.);
}
`,Vd=`uniform sampler2D sceneImage;
uniform vec2 pixel;
uniform float density;
varying vec2 vUv;

// Stable micro-grain refracts the scene through a thin, matte surface.
float noise(vec2 p) {
  vec3 p3 = fract(p.xyx * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 grain = vec2(noise(gl_FragCoord.xy), noise(gl_FragCoord.yx + 71.)) - .5;
  vec2 uv = vUv + pixel * grain * 1.15 * density;
  vec2 d = pixel * .61 * density;
  vec4 color = texture2D(sceneImage, uv) * .40;
  color += texture2D(sceneImage, uv + vec2(d.x, d.y)) * .15;
  color += texture2D(sceneImage, uv + vec2(-d.x, d.y)) * .15;
  color += texture2D(sceneImage, uv + vec2(d.x, -d.y)) * .15;
  color += texture2D(sceneImage, uv - d) * .15;
  color.rgb += grain.x * .010 * color.a;
  gl_FragColor = color;
}
`,kd=Object.assign({"../../props/burger.glb":fs,"../../props/cone.glb":us,"../../props/cupcake.glb":ds,"../../props/headphones.glb":ps,"../../props/milk.glb":hs,"../../props/onigiri.glb":ms,"../../props/pen.glb":_s,"../../props/tablet.glb":gs,"../../props/waveblocker.glb":vs}),zd=new nd;async function Wd(e,n,t){const{scene:i}=await zd.loadAsync(kd["../../props/"+e+".glb"]);i.traverse(l=>{l.isMesh&&((Array.isArray(l.material)?l.material:[l.material]).forEach(m=>m.dispose()),l.material=n)});const a=new xn,r=new mi().setFromObject(i,!0);if(i.position.sub(r.getCenter(new Ge)),t!=="lineup"){const l=t==="banner"?wn:gi,[u,m,p]=l[e].tilt.map(Lt.degToRad);i.rotation.set(u,m,p,"ZXY"),i.position.applyQuaternion(i.quaternion)}r.setFromObject(i,!0),i.position.sub(r.getCenter(new Ge));const{x:o,y:s}=r.getSize(new Ge);return a.add(i),{name:e,pivot:a,unit:t==="lineup"?o:Math.max(o,s)}}function Kd(e,n,t,i){const a=e.getContext("webgl2",{alpha:!0});if(!a)return;const r=new td({canvas:e,context:a,alpha:!0}),o=new hi(0,1,1,0,1,5e4);o.position.z=25e3;const s=new ls,l=new qt(1,1),u=new Ut({side:St,vertexShader:Hd,fragmentShader:Gd,uniforms:{haze:{value:n==="lineup"?.34:.01}}}),m=new Ut({uniforms:{sceneImage:{value:l.texture},pixel:{value:new nt},density:{value:1}},vertexShader:`varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,fragmentShader:Vd}),p=new At(new pi(2,2),m);p.frustumCulled=!1;const v=matchMedia("(prefers-reduced-motion: reduce)"),S=n==="banner",L=n==="lineup",A=S?e.closest(".work-index"):e.closest(".cover");let d=!1,c=!1,C,R=0,T=0,U,w=null,N=0,y,g=null,_=[];function x(Q){if(!U||!d||v.matches||!Q.isPrimary)return;const{clientX:O,clientY:k,timeStamp:se,pointerId:Ee}=Q,ue=e.getBoundingClientRect(),Ie=O-ue.left,Ye=ue.bottom-k;if(!S&&Q.type==="pointerdown"&&Q.button===0)g=Ee,U.press(Ie,Ye);else if(g===Ee)U.aim(Ie,Ye);else{if(Q.pointerType==="touch"||g!==null)return;y&&Q.type==="pointermove"&&U.disturb(Ie,Ye,O-y.clientX,y.clientY-k,(se-y.timeStamp)/1e3)}Q.type!=="pointerenter"&&(T=performance.now()+9500),y={clientX:O,clientY:k,timeStamp:se}}function F(Q){if(!(!U||v.matches||w===Q)){if(w=Q,Q){const O=e.getBoundingClientRect(),k=Q.getBoundingClientRect();U.attract(k.left+k.width/2-O.left,O.bottom-k.top-k.height/2)}else U.release();T=performance.now()+4e3}}function V(Q){(Q==null?void 0:Q.pointerId)!=null&&g!==null&&Q.pointerId!==g||(g!==null&&(U==null||U.release(),g=null,T=performance.now()+9500),w&&F(null),y=null)}function W(Q){N=v.matches?0:(N+Q/56)%1;const O=o.right*1500/1400;for(const{pivot:k,copy:se,startX:Ee}of _)k.position.x=Ee-N*O,se.position.x=k.position.x+O}function K(){r.setRenderTarget(l),r.render(s,o),r.setRenderTarget(null),r.render(p,o)}function z(Q){if(Q>R&&(L||w||g!==null||Q<T||Q-R>=32)){const O=(Q-R)/1e3;L?W(O):U.advance(Math.min(.08,O),Q/1e3),K(),R=Q}C=requestAnimationFrame(z)}function j(){if(cancelAnimationFrame(C),V(),!(!_.length||!d||document.hidden||c)){if(S&&v.matches){i(!1);return}S&&matchMedia("(hover: hover)").matches&&F(A.querySelector("a:hover")),K(),i(!0),R=performance.now(),!v.matches&&(U||L)&&(C=requestAnimationFrame(z))}}function G(){const{clientWidth:Q,clientHeight:O}=e;if(!Q||!O||!_.length)return;const k=Math.min(Math.max(window.devicePixelRatio,1.35),2,Math.sqrt(3e6/(Q*O))),se=Math.round(Q*k),Ee=Math.round(O*k);r.setSize(se,Ee,!1),l.setSize(se,Ee),m.uniforms.pixel.value.set(1/se,1/Ee),m.uniforms.density.value=k,o.right=Q,o.top=O,o.updateProjectionMatrix(),_.forEach((ue,Ie)=>{const{pivot:Ye,name:M,unit:$e}=ue,[Pe,be,me]=Fd(M,n,Q,O);Ye.scale.setScalar(me/$e),Ye.rotation.set(0,0,0),Ye.position.set(Pe,O-be,(Ie-(_.length-1)/2)*4e3),ue.size=me,L&&(ue.startX=Pe,ue.copy.scale.copy(Ye.scale),ue.copy.position.copy(Ye.position))}),L&&W(0),A&&(w=null,U=Bd(_,Q,O,n),U.advance(0,0)),j()}const ae=new ResizeObserver(G),fe=new IntersectionObserver(([Q])=>{d=Q.isIntersecting,j()});function pe(Q){Q.preventDefault(),cancelAnimationFrame(C),i(!1)}e.addEventListener("webglcontextlost",pe),e.addEventListener("webglcontextrestored",G);const Ne=new AbortController;if(A){const{signal:Q}=Ne;if(A.addEventListener("pointerenter",x,{signal:Q}),A.addEventListener("pointermove",x,{signal:Q}),A.addEventListener("pointerleave",V,{signal:Q}),A.addEventListener("pointercancel",V,{signal:Q}),S)for(const O of A.querySelectorAll("a"))O.addEventListener("pointerenter",k=>{k.pointerType!=="touch"&&F(O)},{signal:Q}),O.addEventListener("pointerleave",()=>F(null),{signal:Q});else A.addEventListener("pointerdown",x,{signal:Q}),A.addEventListener("pointerup",V,{signal:Q});window.addEventListener("blur",V,{signal:Q})}v.addEventListener("change",G),document.addEventListener("visibilitychange",j),ae.observe(e),fe.observe(e);function Ue({pivot:Q}){Q.traverse(O=>{var k;return(k=O.geometry)==null?void 0:k.dispose()})}const We=t?[t]:Object.keys(S?wn:gi);return Promise.all(We.map(Q=>Wd(Q,u,n))).then(Q=>{if(c)return Q.forEach(Ue);_=Q,_.forEach(O=>{s.add(O.pivot),L&&(O.copy=O.pivot.clone(),s.add(O.copy))}),G()}).catch(()=>i(!1)),{dispose(){c=!0,cancelAnimationFrame(C),ae.disconnect(),fe.disconnect(),Ne.abort(),v.removeEventListener("change",G),document.removeEventListener("visibilitychange",j),e.removeEventListener("webglcontextlost",pe),e.removeEventListener("webglcontextrestored",G),_.forEach(Ue),u.dispose(),l.dispose(),p.geometry.dispose(),m.dispose(),r.dispose(),r.forceContextLoss()}}}export{Kd as mount};
