import type { Transition } from 'motion/react';

/**
 * Unified Storybook Motion Language for Figo's Christmas World.
 * Carefully tuned springs and GPU-friendly easing curves so every scene,
 * card, button, and modal feels silky-smooth and choreographed by one hand.
 */

export const STORYBOOK_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const STORYBOOK_SPRING: Transition = {
  type: 'spring',
  stiffness: 185,
  damping: 24,
  mass: 0.92,
};

export const STORYBOOK_SPRING_BOUNCY: Transition = {
  type: 'spring',
  stiffness: 235,
  damping: 20,
  mass: 0.85,
};

export const STORYBOOK_SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 135,
  damping: 22,
  mass: 1.05,
};

export const SCENE_TRANSITION: Transition = {
  duration: 0.42,
  ease: STORYBOOK_EASE,
};

export const MODAL_BACKDROP_TRANSITION: Transition = {
  duration: 0.28,
  ease: STORYBOOK_EASE,
};

export const CARD_ENTER = {
  initial: { opacity: 0, y: 16, scale: 0.975 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: STORYBOOK_SPRING,
};

export const HEADER_ENTER = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.44, ease: STORYBOOK_EASE },
};

export const GENTLE_FLOAT = (delay = 0, duration = 4.2) => ({
  y: [0, -5, 0],
  transition: {
    duration,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay,
  },
});

export const TAP_SPRING = {
  whileHover: { scale: 1.03, y: -2, transition: STORYBOOK_SPRING_BOUNCY },
  whileTap: { scale: 0.96, transition: STORYBOOK_SPRING_BOUNCY },
};
