import { Download, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useCallback } from 'react'
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch'
import { CustomButton } from '@/components/custom/custom-button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils/cn'
import { ImageViewerNavigation } from './ImageViewerNavigation'
import type { ImageViewerProps } from './image-viewer.types'
import { useImageGallery } from './use-image-gallery'
import { useImageViewer } from './use-image-viewer'

const BUTTON_CLASS_NAME = 'h-10 min-w-10 px-2 sm:px-3'

export function ImageViewer({
  src,
  alt,
  gallery,
  index,
  children,
}: ImageViewerProps) {
  const {
    current,
    index: currentIndex,
    total,
    hasPrevious,
    hasNext,
    goToPrevious,
    goToNext,
    resetIndex,
    handleKeyDown,
  } = useImageGallery({ src, alt }, gallery, index)
  const {
    rotation,
    isOpen,
    setIsOpen,
    transformRef,
    handleRotate,
    handleDownload,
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
  } = useImageViewer(current.src, current.alt)
  const maxScale = layout?.maxScale ?? 4
  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        resetIndex()
      }
      setIsOpen(open)
    },
    [resetIndex, setIsOpen]
  )

  return (
    <Dialog onOpenChange={handleOpenChange} open={isOpen}>
      <DialogTrigger asChild>
        <button
          className={cn(
            'relative block h-full w-full cursor-zoom-in',
            'transition-opacity hover:opacity-80'
          )}
          type="button"
        >
          {children}
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className={cn(
          'flex h-dvh w-screen max-w-none flex-col gap-0 overflow-hidden p-0',
          'sm:h-[92dvh] sm:w-[95vw]',
          'border-mainBorder bg-white dark:bg-black/95',
          // The toolbar has its own close button.
          '[&>button:last-child]:hidden'
        )}
        onKeyDown={handleKeyDown}
      >
        <DialogTitle className="sr-only">{current.alt}</DialogTitle>
        <TransformWrapper
          centerOnInit
          centerZoomedOut
          doubleClick={{ disabled: true }}
          // Remounts when the fitted size changes, so it is centered again.
          key={layoutKey}
          maxScale={maxScale}
          minScale={1}
          onTransform={handleTransform}
          ref={transformRef}
          // The default jumps straight to 250% on one mouse notch.
          wheel={{ step: 0.003 }}
        >
          <div className="flex shrink-0 items-center gap-2 border-mainBorder border-b p-2">
            <div className="w-12 shrink-0 text-center font-medium text-foreground text-sm">
              {Math.round(scale * 100)}%
            </div>
            <div className="flex flex-1 flex-wrap justify-center gap-1 sm:gap-2">
              <CustomButton
                aria-label="Zoom out"
                className={BUTTON_CLASS_NAME}
                disabled={scale <= 1.01}
                onClick={handleZoomOut}
                size="sm"
              >
                <CustomButton.Icon>
                  <ZoomOut />
                </CustomButton.Icon>
              </CustomButton>
              <CustomButton
                aria-label="Zoom in"
                className={BUTTON_CLASS_NAME}
                disabled={scale >= maxScale - 0.01}
                onClick={handleZoomIn}
                size="sm"
              >
                <CustomButton.Icon>
                  <ZoomIn />
                </CustomButton.Icon>
              </CustomButton>
              <CustomButton
                aria-label="Rotate"
                className={BUTTON_CLASS_NAME}
                onClick={handleRotate}
                size="sm"
              >
                <CustomButton.Icon>
                  <RotateCw />
                </CustomButton.Icon>
              </CustomButton>
              <CustomButton
                aria-label="Download"
                className={BUTTON_CLASS_NAME}
                onClick={handleDownload}
                size="sm"
              >
                <CustomButton.Icon>
                  <Download />
                </CustomButton.Icon>
              </CustomButton>
              <CustomButton
                className={BUTTON_CLASS_NAME}
                onClick={handleReset}
                size="sm"
              >
                Reset
              </CustomButton>
            </div>
            <DialogClose
              aria-label="Close"
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center',
                'rounded-md text-foreground hover:bg-muted'
              )}
            >
              <X className="h-5 w-5" />
            </DialogClose>
          </div>

          {/* biome-ignore lint/a11y: double tap zoom, buttons cover keyboard */}
          <div
            className="relative min-h-0 flex-1 touch-none overflow-hidden"
            onDoubleClick={handleDoubleClick}
            ref={setStage}
          >
            <TransformComponent
              wrapperStyle={{ width: '100%', height: '100%' }}
            >
              <div
                className="flex items-center justify-center"
                style={layout?.box}
              >
                {/* The original file is needed for sharp zoom and natural size */}
                {/* biome-ignore lint/a11y/noNoninteractiveElementInteractions: load */}
                <img
                  alt={current.alt}
                  className="max-w-none shrink-0 select-none"
                  draggable={false}
                  height={layout?.image.height}
                  onLoad={handleImageLoad}
                  src={current.src || '/placeholder.svg'}
                  style={{
                    ...(layout?.image ?? { visibility: 'hidden' }),
                    transform: `rotate(${rotation}deg)`,
                  }}
                  width={layout?.image.width}
                />
              </div>
            </TransformComponent>
          </div>
        </TransformWrapper>
        {total > 1 && (
          <ImageViewerNavigation
            hasNext={hasNext}
            hasPrevious={hasPrevious}
            index={currentIndex}
            onNext={goToNext}
            onPrevious={goToPrevious}
            total={total}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
