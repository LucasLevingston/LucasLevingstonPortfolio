import type React from 'react'

export interface ImageViewerProps {
  alt: string
  children: React.ReactNode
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
