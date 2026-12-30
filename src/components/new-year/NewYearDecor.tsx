import { LIGHTS, LIGHTS_BULBS, LIGHTS_WIRE, TREE, TREE_SHAPES } from "./artwork";

export function NewYearTree({ className = "" }: { className?: string }) {
    return (
        <svg viewBox={`0 0 ${TREE.width} ${TREE.height}`} className={className} aria-hidden="true">
            {TREE_SHAPES.map(({ d, fill }) => <path key={d} d={d} fill={fill} />)}
        </svg>
    );
}

// Narrower cards crop the garland at the sides instead of shrinking it.
export function NewYearLights() {
    return (
        <svg
            viewBox={`0 0 ${LIGHTS.width} ${LIGHTS.height}`}
            preserveAspectRatio="xMidYMin slice"
            className="absolute inset-x-0 top-0 w-full h-[18px] text-ink pointer-events-none"
            aria-hidden="true"
        >
            <path d={LIGHTS_WIRE} fill="none" stroke="currentColor" strokeOpacity={0.35} />
            {LIGHTS_BULBS.map(({ d, fill }) => <path key={d} d={d} fill={fill} />)}
        </svg>
    );
}
