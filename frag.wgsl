@group(0) @binding(0) var<uniform> resolution: vec2f;
@group(0) @binding(1) var videoSampler:   sampler;
@group(0) @binding(2) var<uniform> frame : f32;
@group(0) @binding(3) var<uniform> slider : f32;
@group(0) @binding(4) var<uniform> mouse : vec3f;
@group(0) @binding(5) var<uniform> toggle : f32;
@group(0) @binding(6) var<uniform> selectedColor : vec3f;
@group(1) @binding(0) var videoBuffer: texture_external;

fn random(st : vec2f) -> f32 {
  return fract(sin(dot(st.xy, vec2f(12.9898,88.233)))*43758.5453123*slider);
}

@fragment 
fn fs( @builtin(position) pos : vec4f ) -> @location(0) vec4f {
  let p = pos.xy / resolution;

  let ipos : vec2f = fract(p.xy*(slider));
  let fpos : vec2f = fract(p.xy*(slider));

  var invert = 1.0;
  if(toggle > 0.5){
    invert = -1.0;
  }

  let noise : vec3f = vec3f(random( ipos )) * invert;

  let color : vec3f = selectedColor;

  let video = textureSampleBaseClampToEdge( videoBuffer, videoSampler, p );

  var out = video.rgb * noise;
  out.x += color.x;
  out.y += color.y;
  out.z += color.z;

  return vec4f( out, 1 - (mouse.z * 0.5));
}

