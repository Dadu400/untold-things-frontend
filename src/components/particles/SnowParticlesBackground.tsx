import Particles from 'react-tsparticles';

import { loadFull } from 'tsparticles';
import type { Engine, ISourceOptions } from 'tsparticles-engine';

// Quiet snow behind New Year letters. Periwinkle rather than white, so it shows on the light paper too.
const options: ISourceOptions = {
    particles: {
        number: { value: 45, density: { enable: true, area: 800 } },
        color: { value: "#a4bafc" },
        shape: { type: "circle" },
        opacity: { value: { min: 0.3, max: 0.75 } },
        size: { value: { min: 1.5, max: 4 } },
        move: {
            enable: true,
            direction: "bottom",
            straight: false,
            speed: { min: 0.4, max: 1.1 },
            outModes: { default: "out" },
        },
        wobble: { enable: true, distance: 6, speed: { min: -3, max: 3 } },
    },
};

const init = async (engine: Engine) => {
    await loadFull(engine);
};

const SnowParticlesBackground = () => <Particles id="tsparticles" init={init} options={options} />;

export default SnowParticlesBackground;
