/** Draw the silver/white PIXEL-1 airframe, black nose, gold bands and blue lettering from ARCADE's launch photos. */
export function drawPixelRocket(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, firing: boolean) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)

  if (firing) {
    ctx.fillStyle = "#ed993a"
    ctx.beginPath()
    ctx.moveTo(-5, 25)
    ctx.lineTo(0, 43 + Math.random() * 9)
    ctx.lineTo(5, 25)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = "#fff5bb"
    ctx.beginPath()
    ctx.moveTo(-2, 25)
    ctx.lineTo(0, 36)
    ctx.lineTo(2, 25)
    ctx.fill()
  }

  // Gold fins and a lightly shaded cylindrical airframe.
  ctx.fillStyle = "#d5a82e"
  ctx.strokeStyle = "#8e6f3e"
  ctx.lineWidth = 0.7
  for (const side of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(side * 5.5, 10)
    ctx.lineTo(side * 13, 24)
    ctx.lineTo(side * 5.5, 22)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  const body = ctx.createLinearGradient(-6, 0, 6, 0)
  body.addColorStop(0, "#929da6")
  body.addColorStop(0.3, "#f8faf9")
  body.addColorStop(0.72, "#e9edef")
  body.addColorStop(1, "#a9b2bc")
  ctx.fillStyle = body
  ctx.fillRect(-6, -17, 12, 41)
  ctx.fillStyle = "#161a22"
  ctx.beginPath()
  ctx.moveTo(0, -30)
  ctx.quadraticCurveTo(4, -25, 6, -17)
  ctx.lineTo(-6, -17)
  ctx.quadraticCurveTo(-4, -25, 0, -30)
  ctx.fill()
  ctx.fillStyle = "#d3a228"
  ctx.fillRect(-6, -9, 12, 3)
  ctx.fillRect(-6, 17, 12, 3)
  ctx.fillStyle = "#215da1"
  ctx.font = "bold 6.4px monospace"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.save()
  ctx.translate(0, 4.5)
  ctx.rotate(Math.PI / 2)
  ctx.fillText("PIXEL-1", 0, 0, 21)
  ctx.restore()
  ctx.fillStyle = "#56616e"
  ctx.fillRect(-4, 24, 8, 3)
  ctx.restore()
}
