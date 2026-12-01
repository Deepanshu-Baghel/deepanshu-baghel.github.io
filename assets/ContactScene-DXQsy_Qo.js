import{S as e,f as t,g as n,y as r}from"./index-BC_TMdcT.js";import{C as i,S as a,a as o,c as s,f as c,g as l,h as u,i as d,l as f,m as p,n as m,o as h,p as g,r as _,s as v,t as y,u as b,x,y as S}from"./Studio-xIi8vvjx.js";var C=parseInt(`187`.replace(/\D+/g,``)),w=Object.defineProperty,T=(e,t,n)=>t in e?w(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,E=(e,t,n)=>(T(e,typeof t==`symbol`?t:t+``,n),n);function D(e,t,n,r,i){let a;if(e=e.subarray||e.slice?e:e.buffer,n=n.subarray||n.slice?n:n.buffer,e=t?e.subarray?e.subarray(t,i&&t+i):e.slice(t,i&&t+i):e,n.set)n.set(e,r);else for(a=0;a<e.length;a++)n[a+r]=e[a];return n}function O(e){return e instanceof Float32Array?e:e instanceof b?e.getAttribute(`position`).array:e.map(e=>{let t=Array.isArray(e);return e instanceof a?[e.x,e.y,e.z]:e instanceof x?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e}).flat()}var k=class extends b{constructor(){super(),E(this,`type`,`MeshLine`),E(this,`isMeshLine`,!0),E(this,`positions`,[]),E(this,`previous`,[]),E(this,`next`,[]),E(this,`side`,[]),E(this,`width`,[]),E(this,`indices_array`,[]),E(this,`uvs`,[]),E(this,`counters`,[]),E(this,`widthCallback`,null),E(this,`_attributes`),E(this,`_points`,[]),E(this,`points`),E(this,`matrixWorld`,new u),Object.defineProperties(this,{points:{enumerable:!0,get(){return this._points},set(e){this.setPoints(e,this.widthCallback)}}})}setMatrixWorld(e){this.matrixWorld=e}setPoints(e,t){if(e=O(e),this._points=e,this.widthCallback=t??null,this.positions=[],this.counters=[],e.length&&e[0]instanceof a)for(let t=0;t<e.length;t++){let n=e[t],r=t/(e.length-1);this.positions.push(n.x,n.y,n.z),this.positions.push(n.x,n.y,n.z),this.counters.push(r),this.counters.push(r)}else for(let t=0;t<e.length;t+=3){let n=t/(e.length-1);this.positions.push(e[t],e[t+1],e[t+2]),this.positions.push(e[t],e[t+1],e[t+2]),this.counters.push(n),this.counters.push(n)}this.process()}compareV3(e,t){let n=e*6,r=t*6;return this.positions[n]===this.positions[r]&&this.positions[n+1]===this.positions[r+1]&&this.positions[n+2]===this.positions[r+2]}copyV3(e){let t=e*6;return[this.positions[t],this.positions[t+1],this.positions[t+2]]}process(){let e=this.positions.length/6;this.previous=[],this.next=[],this.side=[],this.width=[],this.indices_array=[],this.uvs=[];let t,n;n=this.compareV3(0,e-1)?this.copyV3(e-2):this.copyV3(0),this.previous.push(n[0],n[1],n[2]),this.previous.push(n[0],n[1],n[2]);for(let r=0;r<e;r++){if(this.side.push(1),this.side.push(-1),t=this.widthCallback?this.widthCallback(r/(e-1)):1,this.width.push(t),this.width.push(t),this.uvs.push(r/(e-1),0),this.uvs.push(r/(e-1),1),r<e-1){n=this.copyV3(r),this.previous.push(n[0],n[1],n[2]),this.previous.push(n[0],n[1],n[2]);let e=r*2;this.indices_array.push(e,e+1,e+2),this.indices_array.push(e+2,e+1,e+3)}r>0&&(n=this.copyV3(r),this.next.push(n[0],n[1],n[2]),this.next.push(n[0],n[1],n[2]))}n=this.compareV3(e-1,0)?this.copyV3(1):this.copyV3(e-1),this.next.push(n[0],n[1],n[2]),this.next.push(n[0],n[1],n[2]),!this._attributes||this._attributes.position.count!==this.counters.length?this._attributes={position:new f(new Float32Array(this.positions),3),previous:new f(new Float32Array(this.previous),3),next:new f(new Float32Array(this.next),3),side:new f(new Float32Array(this.side),1),width:new f(new Float32Array(this.width),1),uv:new f(new Float32Array(this.uvs),2),index:new f(new Uint16Array(this.indices_array),1),counters:new f(new Float32Array(this.counters),1)}:(this._attributes.position.copyArray(new Float32Array(this.positions)),this._attributes.position.needsUpdate=!0,this._attributes.previous.copyArray(new Float32Array(this.previous)),this._attributes.previous.needsUpdate=!0,this._attributes.next.copyArray(new Float32Array(this.next)),this._attributes.next.needsUpdate=!0,this._attributes.side.copyArray(new Float32Array(this.side)),this._attributes.side.needsUpdate=!0,this._attributes.width.copyArray(new Float32Array(this.width)),this._attributes.width.needsUpdate=!0,this._attributes.uv.copyArray(new Float32Array(this.uvs)),this._attributes.uv.needsUpdate=!0,this._attributes.index.copyArray(new Uint16Array(this.indices_array)),this._attributes.index.needsUpdate=!0),this.setAttribute(`position`,this._attributes.position),this.setAttribute(`previous`,this._attributes.previous),this.setAttribute(`next`,this._attributes.next),this.setAttribute(`side`,this._attributes.side),this.setAttribute(`width`,this._attributes.width),this.setAttribute(`uv`,this._attributes.uv),this.setAttribute(`counters`,this._attributes.counters),this.setAttribute(`position`,this._attributes.position),this.setAttribute(`previous`,this._attributes.previous),this.setAttribute(`next`,this._attributes.next),this.setAttribute(`side`,this._attributes.side),this.setAttribute(`width`,this._attributes.width),this.setAttribute(`uv`,this._attributes.uv),this.setAttribute(`counters`,this._attributes.counters),this.setIndex(this._attributes.index),this.computeBoundingSphere(),this.computeBoundingBox()}advance({x:e,y:t,z:n}){let r=this._attributes.position.array,i=this._attributes.previous.array,a=this._attributes.next.array,o=r.length;D(r,0,i,0,o),D(r,6,r,0,o-6),r[o-6]=e,r[o-5]=t,r[o-4]=n,r[o-3]=e,r[o-2]=t,r[o-1]=n,D(r,6,a,0,o-6),a[o-6]=e,a[o-5]=t,a[o-4]=n,a[o-3]=e,a[o-2]=t,a[o-1]=n,this._attributes.position.needsUpdate=!0,this._attributes.previous.needsUpdate=!0,this._attributes.next.needsUpdate=!0}},A=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <fog_pars_vertex>
  #include <clipping_planes_pars_vertex>

  attribute vec3 previous;
  attribute vec3 next;
  attribute float side;
  attribute float width;
  attribute float counters;
  
  uniform vec2 resolution;
  uniform float lineWidth;
  uniform vec3 color;
  uniform float opacity;
  uniform float sizeAttenuation;
  
  varying vec2 vUV;
  varying vec4 vColor;
  varying float vCounters;
  
  vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
  }
  
  void main() {
    float aspect = resolution.x / resolution.y;
    vColor = vec4(color, opacity);
    vUV = uv;
    vCounters = counters;
  
    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4(position, 1.0) * aspect;
    vec4 prevPos = m * vec4(previous, 1.0);
    vec4 nextPos = m * vec4(next, 1.0);
  
    vec2 currentP = fix(finalPosition, aspect);
    vec2 prevP = fix(prevPos, aspect);
    vec2 nextP = fix(nextPos, aspect);
  
    float w = lineWidth * width;
  
    vec2 dir;
    if (nextP == currentP) dir = normalize(currentP - prevP);
    else if (prevP == currentP) dir = normalize(nextP - currentP);
    else {
      vec2 dir1 = normalize(currentP - prevP);
      vec2 dir2 = normalize(nextP - currentP);
      dir = normalize(dir1 + dir2);
  
      vec2 perp = vec2(-dir1.y, dir1.x);
      vec2 miter = vec2(-dir.y, dir.x);
      //w = clamp(w / dot(miter, perp), 0., 4. * lineWidth * width);
    }
  
    //vec2 normal = (cross(vec3(dir, 0.), vec3(0., 0., 1.))).xy;
    vec4 normal = vec4(-dir.y, dir.x, 0., 1.);
    normal.xy *= .5 * w;
    //normal *= projectionMatrix;
    if (sizeAttenuation == 0.) {
      normal.xy *= finalPosition.w;
      normal.xy /= (vec4(resolution, 0., 1.) * projectionMatrix).xy * aspect;
    }
  
    finalPosition.xy += normal.xy * side;
    gl_Position = finalPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    #include <clipping_planes_vertex>
    #include <fog_vertex>
  }
`,j=`
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  #include <clipping_planes_pars_fragment>
  
  uniform sampler2D map;
  uniform sampler2D alphaMap;
  uniform float useGradient;
  uniform float useMap;
  uniform float useAlphaMap;
  uniform float useDash;
  uniform float dashArray;
  uniform float dashOffset;
  uniform float dashRatio;
  uniform float visibility;
  uniform float alphaTest;
  uniform vec2 repeat;
  uniform vec3 gradient[2];
  
  varying vec2 vUV;
  varying vec4 vColor;
  varying float vCounters;
  
  void main() {
    #include <logdepthbuf_fragment>
    vec4 diffuseColor = vColor;
    if (useGradient == 1.) diffuseColor = vec4(mix(gradient[0], gradient[1], vCounters), 1.0);
    if (useMap == 1.) diffuseColor *= texture2D(map, vUV * repeat);
    if (useAlphaMap == 1.) diffuseColor.a *= texture2D(alphaMap, vUV * repeat).a;
    if (diffuseColor.a < alphaTest) discard;
    if (useDash == 1.) diffuseColor.a *= ceil(mod(vCounters + dashOffset, dashArray) - (dashArray * dashRatio));
    diffuseColor.a *= step(vCounters, visibility);
    #include <clipping_planes_fragment>
    gl_FragColor = diffuseColor;     
    #include <fog_fragment>
    #include <tonemapping_fragment>
    #include <${parseInt(`187`.replace(/\D+/g,``))>=154?`colorspace_fragment`:`encodings_fragment`}>
  }
`,M=class extends S{constructor(e){super({uniforms:{...s.fog,lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},color:{value:new c(0xffffff)},gradient:{value:[new c(0xff0000),new c(65280)]},opacity:{value:1},resolution:{value:new x(1,1)},sizeAttenuation:{value:1},dashArray:{value:0},dashOffset:{value:0},dashRatio:{value:.5},useDash:{value:0},useGradient:{value:0},visibility:{value:1},alphaTest:{value:0},repeat:{value:new x(1,1)}},vertexShader:A,fragmentShader:j}),E(this,`lineWidth`),E(this,`map`),E(this,`useMap`),E(this,`alphaMap`),E(this,`useAlphaMap`),E(this,`color`),E(this,`gradient`),E(this,`resolution`),E(this,`sizeAttenuation`),E(this,`dashArray`),E(this,`dashOffset`),E(this,`dashRatio`),E(this,`useDash`),E(this,`useGradient`),E(this,`visibility`),E(this,`repeat`),this.type=`MeshLineMaterial`,Object.defineProperties(this,{lineWidth:{enumerable:!0,get(){return this.uniforms.lineWidth.value},set(e){this.uniforms.lineWidth.value=e}},map:{enumerable:!0,get(){return this.uniforms.map.value},set(e){this.uniforms.map.value=e}},useMap:{enumerable:!0,get(){return this.uniforms.useMap.value},set(e){this.uniforms.useMap.value=e}},alphaMap:{enumerable:!0,get(){return this.uniforms.alphaMap.value},set(e){this.uniforms.alphaMap.value=e}},useAlphaMap:{enumerable:!0,get(){return this.uniforms.useAlphaMap.value},set(e){this.uniforms.useAlphaMap.value=e}},color:{enumerable:!0,get(){return this.uniforms.color.value},set(e){this.uniforms.color.value=e}},gradient:{enumerable:!0,get(){return this.uniforms.gradient.value},set(e){this.uniforms.gradient.value=e}},opacity:{enumerable:!0,get(){return this.uniforms.opacity.value},set(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get(){return this.uniforms.resolution.value},set(e){this.uniforms.resolution.value.copy(e)}},sizeAttenuation:{enumerable:!0,get(){return this.uniforms.sizeAttenuation.value},set(e){this.uniforms.sizeAttenuation.value=e}},dashArray:{enumerable:!0,get(){return this.uniforms.dashArray.value},set(e){this.uniforms.dashArray.value=e,this.useDash=e===0?0:1}},dashOffset:{enumerable:!0,get(){return this.uniforms.dashOffset.value},set(e){this.uniforms.dashOffset.value=e}},dashRatio:{enumerable:!0,get(){return this.uniforms.dashRatio.value},set(e){this.uniforms.dashRatio.value=e}},useDash:{enumerable:!0,get(){return this.uniforms.useDash.value},set(e){this.uniforms.useDash.value=e}},useGradient:{enumerable:!0,get(){return this.uniforms.useGradient.value},set(e){this.uniforms.useGradient.value=e}},visibility:{enumerable:!0,get(){return this.uniforms.visibility.value},set(e){this.uniforms.visibility.value=e}},alphaTest:{enumerable:!0,get(){return this.uniforms.alphaTest.value},set(e){this.uniforms.alphaTest.value=e}},repeat:{enumerable:!0,get(){return this.uniforms.repeat.value},set(e){this.uniforms.repeat.value.copy(e)}}}),this.setValues(e)}copy(e){return super.copy(e),this.lineWidth=e.lineWidth,this.map=e.map,this.useMap=e.useMap,this.alphaMap=e.alphaMap,this.useAlphaMap=e.useAlphaMap,this.color.copy(e.color),this.gradient=e.gradient,this.opacity=e.opacity,this.resolution.copy(e.resolution),this.sizeAttenuation=e.sizeAttenuation,this.dashArray=e.dashArray,this.dashOffset=e.dashOffset,this.dashRatio=e.dashRatio,this.useDash=e.useDash,this.useGradient=e.useGradient,this.visibility=e.visibility,this.alphaTest=e.alphaTest,this.repeat.copy(e.repeat),this}},N=e(r()),P={width:.2,length:1,decay:1,local:!1,stride:0,interval:1},F=(e,t=1)=>(e.set(e.subarray(t)),e.fill(-1/0,-t),e);function I(e,t){let{length:n,local:r,decay:i,interval:o,stride:s}={...P,...t},c=N.useRef(null),[l]=N.useState(()=>new a);N.useLayoutEffect(()=>{e&&(c.current=Float32Array.from({length:n*10*3},(t,n)=>e.position.getComponent(n%3)))},[n,e]);let u=N.useRef(new a),d=N.useRef(0);return h(()=>{if(e&&c.current){if(d.current===0){let t;r?t=e.position:(e.getWorldPosition(l),t=l);let n=+i;for(let e=0;e<n;e++)t.distanceTo(u.current)<s||(F(c.current,3),c.current.set(t.toArray(),c.current.length-3));u.current.copy(t)}d.current++,d.current%=o}}),c}var L=N.forwardRef((e,t)=>{let{children:n}=e,{width:r,length:i,decay:a,local:o,stride:s,interval:c}={...P,...e},{color:u=`hotpink`,attenuation:f,target:p}=e,m=v(e=>e.size),g=v(e=>e.scene),_=N.useRef(null),[y,b]=N.useState(null),S=I(y,{length:i,decay:a,local:o,stride:s,interval:c});N.useEffect(()=>{let e=p?.current||_.current.children.find(e=>e instanceof l);e&&b(e)},[S,p]);let C=N.useMemo(()=>new k,[]),w=N.useMemo(()=>{let e=new M({lineWidth:.1*r,color:u,sizeAttenuation:1,resolution:new x(m.width,m.height)}),t;if(n){if(Array.isArray(n))t=n.find(e=>{let t=e;return typeof t.type==`string`&&t.type===`meshLineMaterial`});else{let e=n;typeof e.type==`string`&&e.type===`meshLineMaterial`&&(t=e)}}return typeof t?.props==`object`&&t?.props!==null&&e.setValues(t.props),e},[r,u,m,n]);return N.useEffect(()=>{w.uniforms.resolution.value.set(m.width,m.height)},[m]),h(()=>{S.current&&C.setPoints(S.current,f)}),N.createElement(`group`,null,d(N.createElement(`mesh`,{ref:t,geometry:C,material:w}),g),N.createElement(`group`,{ref:_},n))}),R=class extends S{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${C>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}},z=e=>e&&e.constructor===Float32Array,B=e=>[e.r,e.g,e.b],V=e=>e instanceof x||e instanceof a||e instanceof i,H=e=>Array.isArray(e)?e:V(e)?e.toArray():[e,e,e];function U(e,t,n){return N.useMemo(()=>{if(t!==void 0){if(z(t))return t;if(t instanceof c){let n=Array.from({length:e*3},()=>B(t)).flat();return Float32Array.from(n)}if(V(t)||Array.isArray(t)){let n=Array.from({length:e*3},()=>H(t)).flat();return Float32Array.from(n)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}var W=N.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:r=1,scale:i=1,size:a,color:s,children:l,...u},d)=>{N.useMemo(()=>o({SparklesImplMaterial:R}),[]);let f=N.useRef(null),m=v(e=>e.viewport.dpr),g=H(i),y=N.useMemo(()=>Float32Array.from(Array.from({length:t},()=>g.map(p.randFloatSpread)).flat()),[t,...g]),b=U(t,a,Math.random),x=U(t,r),S=U(t,n),C=U(t*3,e),w=U(s===void 0?t*3:t,z(s)?s:new c(s),()=>1);return h(e=>{f.current&&f.current.material&&(f.current.material.time=e.clock.elapsedTime)}),N.useImperativeHandle(d,()=>f.current,[]),N.createElement(`points`,_({key:`particle-${t}-${JSON.stringify(i)}`},u,{ref:f}),N.createElement(`bufferGeometry`,null,N.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[y,3]}),N.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[b,1]}),N.createElement(`bufferAttribute`,{attach:`attributes-opacity`,args:[x,1]}),N.createElement(`bufferAttribute`,{attach:`attributes-speed`,args:[S,1]}),N.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[w,3]}),N.createElement(`bufferAttribute`,{attach:`attributes-noise`,args:[C,3]})),l||N.createElement(`sparklesImplMaterial`,{transparent:!0,pixelRatio:m,depthWrite:!1}))}),G=t();function K(){let e=[1.6,0,0],t=[-1,.08,-1.05],n=[-1,.08,1.05],r=[-.9,-.42,0],i=[-.85,.02,0],a=[e,t,i,e,i,n,e,i,r,e,r,i],o=new b;return o.setAttribute(`position`,new g(a.flat(),3)),o.computeVertexNormals(),o}function q({active:e}){let t=(0,N.useMemo)(K,[]),r=(0,N.useRef)(),i=(0,N.useRef)(),a=(0,N.useRef)({v:0});return(0,N.useEffect)(()=>{e&&n.to(a.current,{v:1,duration:2,ease:`cine`})},[e]),h(e=>{let t=e.clock.elapsedTime,n=a.current.v,i=r.current;i.position.set(Math.sin(t*.5)*.5+(1-n)*-5,Math.sin(t*.8)*.3+(1-n)*-2,Math.cos(t*.5)*.4),i.rotation.set(-.35+Math.sin(t*.8)*.12+e.pointer.y*.2,-.5+e.pointer.x*.35,.35+Math.cos(t*.5)*.1),i.visible=n>.01}),(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(L,{width:1.6,length:7,color:`#FF8A3D`,attenuation:e=>e*e,target:i}),(0,G.jsxs)(`group`,{ref:r,scale:.9,children:[(0,G.jsx)(`mesh`,{geometry:t,children:(0,G.jsx)(`meshStandardMaterial`,{color:`#F4F0EA`,metalness:.35,roughness:.28,flatShading:!0,side:2})}),(0,G.jsx)(`mesh`,{ref:i,position:[-.9,-.1,0]})]})]})}function J({active:e,lite:t}){return(0,G.jsxs)(m,{className:`scene-contact`,camera:{position:[0,0,7],fov:40},children:[(0,G.jsx)(y,{rim:[2,-2,-2]}),(0,G.jsx)(q,{active:e}),(0,G.jsx)(W,{count:t?18:40,scale:[7,4,3],size:2.2,speed:.25,color:`#FFB56B`,opacity:.6})]})}export{J as default};