export const SMOOTH_EASE = [0.22, 1, 0.36, 1]

export const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: SMOOTH_EASE },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease: SMOOTH_EASE },
  },
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.04,
    },
  },
}

export const fadeUpItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: SMOOTH_EASE },
  },
}

export const cardHover = {
  y: -3,
  transition: { duration: 0.2, ease: SMOOTH_EASE },
}

export const buttonTap = { scale: 0.97 }
