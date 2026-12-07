import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionStyle,
} from 'framer-motion';
import { type PointerEvent as ReactPointerEvent, type ReactNode, useEffect } from 'react';

type TiltOptions = {
  deviceOrientation?: boolean;
  enabled?: boolean;
  hoverScale?: number;
  maxTilt?: number;
};

type TiltSurfaceProps = TiltOptions & {
  children: ReactNode;
  className: string;
};

type TiltBindings = {
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
  style: MotionStyle;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function useInteractiveTilt({
  deviceOrientation = false,
  enabled = true,
  hoverScale = 1,
  maxTilt = 6,
}: TiltOptions): TiltBindings {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const springRotateX = useSpring(rotateX, { damping: 22, mass: .7, stiffness: 180 });
  const springRotateY = useSpring(rotateY, { damping: 22, mass: .7, stiffness: 180 });
  const springScale = useSpring(scale, { damping: 20, mass: .6, stiffness: 180 });
  const isEnabled = enabled && !prefersReducedMotion;

  useEffect(() => {
    if (!isEnabled || !deviceOrientation || !window.matchMedia('(pointer: coarse)').matches) {
      return undefined;
    }

    const handleDeviceOrientation = (event: DeviceOrientationEvent): void => {
      if (typeof event.beta !== 'number' || typeof event.gamma !== 'number') {
        return;
      }

      rotateX.set(clamp(event.beta / 10, -maxTilt, maxTilt));
      rotateY.set(clamp(event.gamma / 10, -maxTilt, maxTilt));
    };

    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', handleDeviceOrientation);
  }, [deviceOrientation, isEnabled, maxTilt, rotateX, rotateY]);

  const reset = (): void => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>): void => {
    if (!isEnabled || event.pointerType === 'touch') {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
    const vertical = (event.clientY - bounds.top) / bounds.height - .5;

    rotateX.set(clamp(vertical * -maxTilt * 2, -maxTilt, maxTilt));
    rotateY.set(clamp(horizontal * maxTilt * 2, -maxTilt, maxTilt));
  };

  const handlePointerEnter = (): void => {
    if (isEnabled) {
      scale.set(hoverScale);
    }
  };

  return {
    onPointerEnter: handlePointerEnter,
    onPointerLeave: reset,
    onPointerMove: handlePointerMove,
    style: {
      rotateX: springRotateX,
      rotateY: springRotateY,
      scale: springScale,
      transformPerspective: 1000,
      transformStyle: 'preserve-3d',
    },
  };
}

export function TiltSurface({ children, className, ...options }: TiltSurfaceProps) {
  const bindings = useInteractiveTilt(options);

  return (
    <motion.div className={className} {...bindings}>
      {children}
    </motion.div>
  );
}

type RevealSectionProps = {
  children: ReactNode;
  className: string;
  id?: string;
};

export function RevealSection({ children, className, id }: RevealSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = prefersReducedMotion === false;

  return (
    <motion.section
      className={className}
      id={id}
      initial={shouldAnimate ? { opacity: 0, rotateX: -2, y: 26 } : false}
      transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: .14, once: true }}
      whileInView={shouldAnimate ? { opacity: 1, rotateX: 0, y: 0 } : undefined}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </motion.section>
  );
}
