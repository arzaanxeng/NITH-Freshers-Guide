import { useEffect, useRef, useState } from 'react'
import { Compass } from 'lucide-react'

const columns = 100
const rows = 64

// An illustrative height field of branching, overlapping ridges.
function height(x: number, y: number) {
  const ridge = (center: number, width: number) => Math.exp(-((y - center) ** 2) / width)
  const primary = .34 + .15 * Math.sin(x * 5 + .8) + .065 * Math.sin(x * 16)
  const shoulder = .7 - x * .26 + .07 * Math.sin(x * 9)
  const texture = .055 * Math.sin(26 * x + 12 * y) * Math.cos(19 * y - 6 * x)
    + .022 * Math.sin(63 * x - 51 * y) * Math.cos(47 * y + 31 * x)
  return .8 * ridge(primary, .042) * (.66 + .25 * Math.sin(x * 3 + .25))
    + .42 * ridge(shoulder, .025) + texture + .11 * (1 - y)
}

type Point = [number, number]
const field = Array.from({ length: rows + 1 }, (_, y) =>
  Array.from({ length: columns + 1 }, (_, x) => height(x / columns, y / rows)),
)

function contourPath(level: number) {
  const path = new Path2D()
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const values = [field[y][x], field[y][x + 1], field[y + 1][x + 1], field[y + 1][x]]
      if (values.every(value => value >= level) || values.every(value => value < level)) continue
      const points: Point[] = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]
      const crossings: Point[] = []
      for (let edge = 0; edge < 4; edge++) {
        const next = (edge + 1) % 4
        if ((values[edge] >= level) === (values[next] >= level)) continue
        const fraction = (level - values[edge]) / (values[next] - values[edge])
        const [x1, y1] = points[edge]
        const [x2, y2] = points[next]
        crossings.push([(x1 + fraction * (x2 - x1)) / columns, (y1 + fraction * (y2 - y1)) / rows])
      }
      // Resolve four-edge cells using the height at the cell center.
      if (crossings.length === 4 && (values[0] >= level) === (values.reduce((sum, value) => sum + value, 0) / 4 >= level)) {
        const [first, ...rest] = crossings
        crossings.splice(0, 4, ...rest, first)
      }
      for (let i = 0; i + 1 < crossings.length; i += 2) {
        path.moveTo(...crossings[i])
        path.lineTo(...crossings[i + 1])
      }
    }
  }
  return path
}

let contours: Path2D[] | undefined

export function TerrainMap() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [showRidges, setShowRidges] = useState(false)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    contours ??= Array.from({ length: 24 }, (_, index) => contourPath((index + 1) * .04))
    const paths = contours
    const draw = () => {
      const { width, height } = element.getBoundingClientRect()
      if (!width || !height) return
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      element.width = Math.round(width * pixelRatio)
      element.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.strokeStyle = getComputedStyle(element).color
      const scale = new DOMMatrix().scale(width, height)
      paths.forEach((path, index) => {
        const major = (index + 1) % 5 === 0
        const lower = index < 12
        context.globalAlpha = showRidges && lower ? .09 : major ? .64 : showRidges ? .55 : .31
        context.lineWidth = major ? 1.25 : .85
        const scaled = new Path2D()
        scaled.addPath(path, scale)
        context.stroke(scaled)
      })
    }

    const resize = new ResizeObserver(draw)
    const theme = new MutationObserver(draw)
    resize.observe(element)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    draw()
    return () => {
      resize.disconnect()
      theme.disconnect()
    }
  }, [showRidges])

  return (
    <figure className="terrain-map" aria-label="Illustrated Himalayan terrain">
      <div className="terrain-plot">
        <canvas ref={canvas} role="img" aria-label={showRidges ? 'Illustrated contour lines around the highest ridges' : 'Illustrated contour lines showing valleys and ridges'} />
        <Compass className="terrain-compass" size={23} strokeWidth={1.4} aria-hidden="true" />
      </div>
      <figcaption>
        <span>Himachal foothills <small>Terrain illustration</small></span>
        <button type="button" className="quiet-control" aria-pressed={showRidges} onClick={() => setShowRidges(value => !value)}>Highlight ridges</button>
      </figcaption>
    </figure>
  )
}
