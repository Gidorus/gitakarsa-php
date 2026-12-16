import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

const hiddenTransforms: Record<RevealDirection, string> = {
    up: 'translate-y-7 opacity-0',
    left: '-translate-x-7 opacity-0',
    right: 'translate-x-7 opacity-0',
    scale: 'scale-95 opacity-0',
};

export function Reveal({
    children,
    className = '',
    delay = 0,
    direction = 'up',
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: RevealDirection;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            typeof IntersectionObserver === 'undefined' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setVisible(true);
            return;
        }

        const node = ref.current;
        if (!node) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.disconnect();
                    }
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out will-change-transform motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
                visible
                    ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
                    : hiddenTransforms[direction]
            } ${className}`}
        >
            {children}
        </div>
    );
}
