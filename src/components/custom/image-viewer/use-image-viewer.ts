import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch'
import { getImageLayout, getTapZoom } from './image-viewer.layout'
import type { Size } from './image-viewer.types'

export function useImageViewer(src: string, alt: string) {
  const [rotation, setRotation] = useState(0)
  const [isOpen, setOpenState] = useState(false)
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  const [stageSize, setStageSize] = useState<Size | null>(null)
  const [natural, setNatural] = useState<(Size & { src: string }) | null>(null)
  // The size of the previous image must not be used to lay out the next one.
  const naturalSize = natural?.src === src ? natural : null
  // The wrapper's render-prop state does not re-render on zoom, so the scale
  // is mirrored here to keep the percentage and buttons up to date.
  const [scale, setScale] = useState(1)
  const transformRef = useRef<ReactZoomPanPinchContentRef | null>(null)

  // The dialog mounts its content only while open, so the stage is tracked
  // through state and observed for window resizes and phone orientation.
  useEffect(() => {
    if (!stage) {
      return
    }
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = stage
      setStageSize(current =>
        current?.width === width && current.height === height
          ? current
          : { width, height }
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [stage])

  const setIsOpen = useCallback((open: boolean) => {
    setOpenState(open)
    if (!open) {
      setRotation(0)
    }
  }, [])

  const handleImageLoad = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      const { naturalWidth: width, naturalHeight: height } = event.currentTarget
      setNatural(current =>
        current?.src === src &&
        current.width === width &&
        current.height === height
          ? current
          : { src, width, height }
      )
    },
    [src]
  )

  const layout = getImageLayout(naturalSize, stageSize, rotation)
  // Includes the image, so two of the same size don't share the zoom.
  const layoutKey = layout
    ? `${src}-${layout.box.width}x${layout.box.height}`
    : `${src}-loading`

  // A new fitted size remounts the wrapper, which starts again at 100%.
  useEffect(() => {
    setScale(1)
  }, [layoutKey, isOpen])

  // Each image starts upright.
  useEffect(() => {
    setRotation(0)
  }, [src])

  const handleTransform = useCallback(
    (_: unknown, state: { scale: number }) => setScale(state.scale),
    []
  )

  // Double tap is handled here: on touch screens the library's own handler
  // runs twice per gesture (touchstart and dblclick) and undoes the zoom.
  const handleDoubleClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const controls = transformRef.current
      if (!(controls && layout && stageSize)) {
        return
      }
      const current = controls.instance.state
      if (current.scale > 1.01) {
        controls.resetTransform()
        return
      }
      const bounds = event.currentTarget.getBoundingClientRect()
      const zoom = getTapZoom({
        box: layout.box,
        maxScale: layout.maxScale,
        point: {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top,
        },
        position: { x: current.positionX, y: current.positionY },
        stage: stageSize,
      })
      controls.setTransform(zoom.x, zoom.y, zoom.scale)
    },
    [layout, stageSize]
  )

  const handleRotate = useCallback(() => {
    setRotation(prev => (prev + 90) % 360)
  }, [])

  const handleDownload = useCallback(() => {
    const link = document.createElement('a')
    link.href = src
    link.download = alt || 'image'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }, [src, alt])

  const resetRotation = useCallback(() => setRotation(0), [])

  // Zoom controls go through the wrapper ref so the buttons get stable
  // handlers instead of inline closures over the render-prop helpers.
  const handleZoomIn = useCallback(() => {
    transformRef.current?.zoomIn()
  }, [])

  const handleZoomOut = useCallback(() => {
    transformRef.current?.zoomOut()
  }, [])

  const handleReset = useCallback(() => {
    transformRef.current?.resetTransform()
    setRotation(0)
  }, [])

  return {
    rotation,
    isOpen,
    setIsOpen,
    transformRef,
    handleRotate,
    handleDownload,
    resetRotation,
    handleZoomIn,
    handleZoomOut,
    handleReset,
    setStage,
    handleImageLoad,
    layout,
    layoutKey,
    scale,
    handleTransform,
    handleDoubleClick,
  }
}
