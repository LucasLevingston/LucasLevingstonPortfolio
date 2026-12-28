import { describe, expect, it } from 'vitest'
import { getImageLayout, getTapZoom } from './image-viewer.layout'

const phone = { width: 390, height: 780 }
const desktop = { width: 1360, height: 760 }

describe('getImageLayout', () => {
  it('returns null until both sizes are known', () => {
    expect(getImageLayout(null, phone, 0)).toBeNull()
    expect(getImageLayout(phone, { width: 0, height: 0 }, 0)).toBeNull()
  })

  it('fits a wide image to the width of a phone and allows deep zoom', () => {
    const layout = getImageLayout({ width: 1950, height: 1000 }, phone, 0)

    expect(layout?.box).toEqual({ width: 390, height: 200 })
    expect(layout?.maxScale).toBe(10)
  })

  it('fits a tall image to the height of a desktop', () => {
    const layout = getImageLayout({ width: 1080, height: 2280 }, desktop, 0)

    expect(layout?.box.height).toBe(760)
    expect(layout?.box.width).toBeCloseTo(360)
  })

  it('does not enlarge a small image more than twice', () => {
    const layout = getImageLayout({ width: 200, height: 100 }, desktop, 0)

    expect(layout?.box).toEqual({ width: 400, height: 200 })
  })

  it('swaps the box sides when the image is sideways', () => {
    const layout = getImageLayout({ width: 1560, height: 390 }, phone, 90)

    expect(layout?.box).toEqual({ width: 195, height: 780 })
    expect(layout?.image).toEqual({ width: 780, height: 195 })
  })
})

describe('getTapZoom', () => {
  const box = { width: 390, height: 200 }
  const stage = { width: 390, height: 780 }

  it('fills the stage height and keeps the content inside the edges', () => {
    const zoom = getTapZoom({
      box,
      maxScale: 10,
      point: { x: 0, y: 390 },
      position: { x: 0, y: 290 },
      stage,
    })

    expect(zoom.scale).toBeCloseTo(3.9)
    expect(zoom.x).toBe(0)
    expect(zoom.y).toBeCloseTo(0)
  })

  it('never goes past the maximum zoom', () => {
    const zoom = getTapZoom({
      box,
      maxScale: 2,
      point: { x: 195, y: 390 },
      position: { x: 0, y: 290 },
      stage,
    })

    expect(zoom).toEqual({ scale: 2, x: -195, y: 190 })
  })
})
