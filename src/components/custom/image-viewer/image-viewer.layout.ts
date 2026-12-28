import type { ImageLayout, Size } from './image-viewer.types'

/** Small images are enlarged at most this much, so they don't turn blurry. */
const MAX_UPSCALE = 2
const MIN_MAX_SCALE = 4

/** Fits the whole (possibly rotated) image inside the stage. */
export function getImageLayout(
  natural: Size | null,
  stage: Size | null,
  rotation: number
): ImageLayout | null {
  if (!(natural?.width && natural.height && stage?.width && stage.height)) {
    return null
  }

  const isSideways = rotation % 180 !== 0
  const boxWidth = isSideways ? natural.height : natural.width
  const boxHeight = isSideways ? natural.width : natural.height
  const fit = Math.min(
    stage.width / boxWidth,
    stage.height / boxHeight,
    MAX_UPSCALE
  )

  return {
    box: { width: boxWidth * fit, height: boxHeight * fit },
    image: { width: natural.width * fit, height: natural.height * fit },
    // A large screenshot on a phone needs far more than 4x to be readable.
    maxScale: Math.max(MIN_MAX_SCALE, MAX_UPSCALE / fit),
  }
}

const MIN_TAP_SCALE = 2.5

export interface TapZoomInput {
  box: Size
  maxScale: number
  point: { x: number; y: number }
  position: { x: number; y: number }
  stage: Size
}

/** Where to move the content so a double tap zooms into the tapped point. */
export function getTapZoom({
  box,
  maxScale,
  point,
  position,
  stage,
}: TapZoomInput) {
  // At least enough to fill the stage, so wide screenshots become readable.
  const fill = Math.max(stage.width / box.width, stage.height / box.height)
  const scale = Math.min(maxScale, Math.max(MIN_TAP_SCALE, fill))
  const clamp = (value: number, content: number, view: number) =>
    content <= view
      ? (view - content) / 2
      : Math.min(0, Math.max(view - content, value))

  return {
    scale,
    x: clamp(
      point.x - (point.x - position.x) * scale,
      box.width * scale,
      stage.width
    ),
    y: clamp(
      point.y - (point.y - position.y) * scale,
      box.height * scale,
      stage.height
    ),
  }
}
