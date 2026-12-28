import { useCallback, useState } from 'react'
import type { GalleryImage } from './image-viewer.types'

export function useImageGallery(
  image: GalleryImage,
  gallery: GalleryImage[] = [],
  startIndex = 0
) {
  const [index, setIndex] = useState(startIndex)
  const total = gallery.length
  const lastIndex = Math.max(total - 1, 0)

  const goToPrevious = useCallback(() => {
    setIndex(current => Math.max(current - 1, 0))
  }, [])

  const goToNext = useCallback(() => {
    setIndex(current => Math.min(current + 1, lastIndex))
  }, [lastIndex])

  // Every opening starts at the thumbnail that was clicked.
  const resetIndex = useCallback(() => setIndex(startIndex), [startIndex])

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        goToPrevious()
      } else if (event.key === 'ArrowRight') {
        goToNext()
      }
    },
    [goToPrevious, goToNext]
  )

  return {
    current: gallery[index] ?? image,
    index,
    total,
    hasPrevious: index > 0,
    hasNext: index < lastIndex,
    goToPrevious,
    goToNext,
    resetIndex,
    handleKeyDown,
  }
}
