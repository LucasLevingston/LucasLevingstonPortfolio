import { MotionConfig, motion } from 'framer-motion'
import { scrollSlide } from '@/lib/utils/motion-reveal'
import type { SlideInProps } from './slide-in.types'

export function SlideIn({ children, from }: SlideInProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div {...scrollSlide(from)}>{children}</motion.div>
    </MotionConfig>
  )
}
