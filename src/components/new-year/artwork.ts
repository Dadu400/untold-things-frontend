// New Year artwork as plain path data, so the card (SVG) and the share image (canvas) draw the same thing.

export type Shape = { d: string; fill: string };

const GOLD = "#f5b82e";
const RED = "#D93835";
const PERIWINKLE = "#a4bafc";
const GREEN = "#24a148";

const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

export const TREE = { width: 24, height: 32 };
export const TREE_SHAPES: Shape[] = [
    { d: "M10.300 26h3.400v5.500h-3.400Z", fill: "#8a5a3c" },
    { d: "M12 13L21.700 26.500Q12 29.500 2.300 26.500Z", fill: "#1a7d37" },
    { d: "M12 8.500L19.700 20Q12 22.600 4.300 20Z", fill: "#209045" },
    { d: "M12 4L17.700 13.500Q12 15.600 6.300 13.500Z", fill: GREEN },
    { d: dot(8.2, 24.4, 1.3), fill: GOLD },
    { d: dot(15.6, 24.8, 1.3), fill: PERIWINKLE },
    { d: dot(13.8, 18.2, 1.3), fill: RED },
    { d: dot(10.8, 11.6, 1.1), fill: GOLD },
    { d: "M12 0C12.400 2.500 13.500 3.600 16 4C13.500 4.400 12.400 5.500 12 8C11.600 5.500 10.500 4.400 8 4C10.500 3.600 11.600 2.500 12 0Z", fill: GOLD },
];

// A garland as wide as the widest card: four swags with three bulbs on each.
export const LIGHTS = { width: 340, height: 18 };
const PINS = [-5, 82.5, 170, 257.5, 345];
const PIN_Y = 1.5;
const SAG_Y = 13;

export const LIGHTS_WIRE = PINS.slice(1).reduce(
    (path, x, i) => `${path}Q${(PINS[i] + x) / 2} ${SAG_Y} ${x} ${PIN_Y}`,
    `M${PINS[0]} ${PIN_Y}`
);

const BULB_COLORS = [GOLD, RED, PERIWINKLE, GREEN];

export const LIGHTS_BULBS: Shape[] = PINS.slice(1).flatMap((end, swag) =>
    [0.2, 0.5, 0.8].map((t, i) => {
        const start = PINS[swag];
        const x = start + (end - start) * t;
        // point on the swag's quadratic curve
        const y = PIN_Y * ((1 - t) ** 2 + t ** 2) + SAG_Y * 2 * t * (1 - t);
        return {
            d: `M${x} ${y}c3.400 1.800 3.400 7.500 0 7.500c-3.400 0-3.400-5.700 0-7.500Z`,
            fill: BULB_COLORS[(swag * 3 + i) % BULB_COLORS.length],
        };
    })
);
