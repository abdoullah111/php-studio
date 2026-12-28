let page=0,active=0,mouseX=0,mouseY=0,pulse=0
function liquid(T){
const gfx=new T.WebGLRenderer({canvas:document.querySelector('canvas'),alpha:true,antialias:true})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,50)
cam.position.z=9
const material=new T.ShaderMaterial({
uniforms:{t:{value:0},mixColor:{value:0},pointer:{value:new T.Vector2()}},
vertexShader:`uniform float t;
varying vec3 v,n;
void main(){
vec3 p=position;
float d=.06*sin(3.*p.x+t)*sin(2.*p.y+t)+.045*cos(4.*p.z+t);
vec4 a=modelViewMatrix*vec4(p+normal*d,1.);
v=a.xyz;n=normalMatrix*normal;
gl_Position=projectionMatrix*a;}`,
fragmentShader:`varying vec3 v,n;
uniform float t,mixColor;
uniform vec2 pointer;
float band(float x,float w){return exp(-abs(x)*w);}
void main(){
vec3 N=normalize(n),V=normalize(-v);
vec3 R=reflect(-V,N);
float edge=pow(1.-clamp(dot(N,V),0.,1.),2.);
float a=R.y+.34*sin(3.*R.x+t*.52)+.23*cos(R.z*4.+pointer.y)+.18*pointer.x;
vec3 lilac=vec3(.57,.46,1.),lime=vec3(.77,1.,.25);
vec3 ink=mix(lilac,lime,mixColor);
vec3 color=vec3(.035,.035,.075)+vec3(.15,.13,.19)*(.5+.5*R.z);
color+=ink*(band(a+.34,4.)*.91+edge*.7);
color+=vec3(.60,.79,1.)*band(a-.33,5.);
color+=vec3(.97,.95,1.)*(band(a-.48,25.)+band(a+.69,22.)+.8*band(R.x+.72,29.));
color+=mix(lime,lilac,mixColor)*band(a+.045,16.)*.63;
color+=vec3(.82,.86,1.)*pow(max(0.,R.y),10.);
color+=edge*.46;
gl_FragColor=vec4(color,1.);}`})
const group=new T.Group();scene.add(group)
let knot=new T.Mesh(new T.TorusKnotGeometry(1.06,.41,440,64,2,3),material);group.add(knot)
let balls=[]
for(let i=0;i<6;i++){
let b=new T.Mesh(new T.SphereGeometry(.062+i*.018,36,28),material);balls.push(b);group.add(b)}
function resize(){gfx.setPixelRatio(Math.min(devicePixelRatio,1.55));gfx.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
resize();addEventListener('resize',resize)
group.position.x=cam.aspect<1?0:cam.aspect*1.49;let x=0,y=0,turn=0,zoom=Math.min(1.07,cam.aspect*.56)
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
function draw(now){
let t=reduce?0:now*.00062
x+=(mouseX-x)*.07;y+=(mouseY-y)*.07;turn+=((page*.95+active*.38)-turn)*.065
let chapter=[0,1,5,9].includes(page)
zoom+=((chapter?Math.min(1.07,cam.aspect*.56):1.95)-zoom)*.05
pulse*=.93
group.scale.setScalar(zoom*(1+pulse*.1))
group.position.x+=((chapter?(cam.aspect<1?0:cam.aspect*1.49):active-1)-group.position.x)*.055
group.position.y+=((cam.aspect<1&&chapter?1.35:0)-group.position.y)*.07
knot.rotation.set(t*.35+turn*.52+y*.42,t*.42+x*.8+turn,.24*Math.sin(t)+turn*.52)
balls.forEach((b,i)=>{let angle=i*1.047+t*.26;b.position.set(2.13*Math.cos(angle),2.15*Math.sin(angle),Math.sin(t+i)*.66)})
material.uniforms.t.value=t;material.uniforms.pointer.value.set(x,y)
material.uniforms.mixColor.value+=((page>=5?1:0)-material.uniforms.mixColor.value)*.045
gfx.render(scene,cam);requestAnimationFrame(draw)}
draw(0)}
try{liquid(THREE)}catch(e){document.body.classList.add('fallback')}
