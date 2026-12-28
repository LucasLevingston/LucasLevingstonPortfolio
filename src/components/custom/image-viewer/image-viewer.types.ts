import type React from 'react'

export interface GalleryImage {
  alt: string
  src: string
}

export interface ImageViewerProps {
  alt: string
  children: React.ReactNode
  /** Images the viewer can step through, starting at `index`. */
  gallery?: GalleryImage[]
  index?: number
  src: string
}

export interface Size {
  height: number
  width: number
}

export interface ImageLayout {
  box: Size
  image: Size
  maxScale: number
}

export interface ImageViewerNavigationProps {
  hasNext: boolean
  hasPrevious: boolean
  index: number
  onNext: () => void
  onPrevious: () => void
  total: number
}
