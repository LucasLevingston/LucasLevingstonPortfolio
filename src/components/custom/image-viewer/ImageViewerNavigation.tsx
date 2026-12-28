import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { ImageViewerNavigationProps } from './image-viewer.types'

// `aria-disabled` keeps the focus on the button at the first and last image,
// so the arrow keys keep working.
const ARROW_CLASS_NAME = cn(
  'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center',
  'justify-center rounded-full border-2 border-mainColor bg-black/70',
  'text-white transition-opacity hover:bg-black',
  'aria-disabled:cursor-default aria-disabled:opacity-30'
)

export function ImageViewerNavigation({
  index,
  total,
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
}: ImageViewerNavigationProps) {
  return (
    <>
      <button
        aria-disabled={!hasPrevious}
        aria-label="Previous image"
        className={cn(ARROW_CLASS_NAME, 'left-2')}
        onClick={onPrevious}
        type="button"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        aria-disabled={!hasNext}
        aria-label="Next image"
        className={cn(ARROW_CLASS_NAME, 'right-2')}
        onClick={onNext}
        type="button"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
      <p
        aria-live="polite"
        className={cn(
          '-translate-x-1/2 absolute bottom-3 left-1/2 z-10 rounded-full',
          'bg-black/70 px-3 py-1 font-medium text-sm text-white'
        )}
      >
        {index + 1} / {total}
      </p>
    </>
  )
}
