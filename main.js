// node node_modules/http-server/bin/http-server
import { default as gulls } from 'https://cbcdn.githack.com/charlieroberts/gulls/raw/branch/main/gulls.js'
import { default as Video    } from './video.js'
import { default as Mouse } from './mouse.js'

const sg     = await gulls.init(),
      frag   = await gulls.import( './frag.wgsl' ),
      shader = gulls.constants.vertex + frag

await Video.init()
Mouse.init()

const back = new Float32Array( gulls.width * gulls.height * 4 )
const slider = document.querySelector('#slider')
let slider_u = sg.uniform( slider.value )
let frame = sg.uniform( 0 )

const mouse = sg.uniform( Mouse.values )

const toggle = document.querySelector('#toggle')
let toggle_u = sg.uniform( toggle.value )

const radios = document.querySelectorAll('input[name="color"]');
let radios_u = sg.uniform( [0.0, 0.0, 0.0] );
radios.forEach(radio => {
    radio.addEventListener('change', () => {

        switch (radio.value) {
            case "red":
                radios_u.value = [0.5, 0.0, 0.0];
                break;
            case "green":
                radios_u.value = [0.0, 0.5, 0.0];
                break;
            case "blue":
                radios_u.value = [0.0, 0.0, 0.5];
                break;
        }
    });
});

const render = await sg.render({
  shader,
  data:[
    sg.uniform([ sg.width, sg.height ]),
    sg.sampler(),
    frame,
    slider_u,
    mouse,
    toggle_u,
    radios_u,
    sg.video( Video.element )
  ],
  onframe() { frame.value++ },
  onframe() { mouse.value = Mouse.values }
})

slider.oninput = () => slider_u.value = slider.value
toggle.oninput = () => {
    toggle_u.value = toggle.checked ? 1.0 : 0.0;
};

sg.run( render )
