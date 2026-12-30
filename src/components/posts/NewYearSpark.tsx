import { useEffect, useRef, useState } from "react";

const RAYS = 8;

// A small star on the bubble's corner; the first time it scrolls into view it goes off
// like a tiny firework, then stays still.
function NewYearSpark() {
    const ref = useRef<HTMLSpanElement>(null);
    const [lit, setLit] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === "undefined") {
            setLit(true);
            return;
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setLit(true);
            observer.disconnect();
        }, { threshold: 0.5 });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <span ref={ref} className={`new-year-spark ${lit ? "is-lit" : ""}`} aria-hidden="true">
            {Array.from({ length: RAYS }, (_, i) => (
                <i key={i} style={{ transform: `rotate(${(360 / RAYS) * i}deg)` }} />
            ))}
            <svg viewBox="0 0 24 24">
                <path d="M12 0C13 7.5 16.5 11 24 12C16.5 13 13 16.5 12 24C11 16.5 7.5 13 0 12C7.5 11 11 7.5 12 0Z" />
            </svg>
        </span>
    );
}

export default NewYearSpark;
