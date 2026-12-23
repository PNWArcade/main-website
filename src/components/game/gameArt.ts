/** Purdue-inspired black and gold collectible, designed for the small game HUD. */
export function drawPurdueCoin(ctx: CanvasRenderingContext2D, x: number, y: number, radius = 13) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(radius / 13, radius / 13)
  ctx.fillStyle = "#cfb991"
  ctx.strokeStyle = "#8e6f3e"
  ctx.lineWidth = 1.5
  ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
  ctx.fillStyle = "#101010"
  ctx.beginPath(); ctx.arc(0, 0, 10.2, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = "#cfb991"
  ctx.font = "italic 900 19px Arial Black, Arial, sans-serif"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText("P", -.7, 1)
  ctx.restore()
}

export function drawRock(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, seed: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(seed)
  const shade = ctx.createLinearGradient(-radius, -radius, radius, radius)
  shade.addColorStop(0, "#9ca3a9")
  shade.addColorStop(1, "#414851")
  ctx.fillStyle = shade
  ctx.strokeStyle = "#343b43"
  ctx.lineWidth = 2
  ctx.beginPath()
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4
    const length = radius * (.83 + .17 * Math.sin(seed * 3 + i * 2.1))
    const px = Math.cos(angle) * length, py = Math.sin(angle) * length
    if (!i) ctx.moveTo(px, py); else ctx.lineTo(px, py)
  }
  ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.fillStyle = "#515a64"
  ctx.beginPath(); ctx.ellipse(-radius * .24, -radius * .18, radius * .28, radius * .20, -.4, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.ellipse(radius * .35, radius * .25, radius * .17, radius * .14, .3, 0, Math.PI * 2); ctx.fill()
  ctx.restore()
}

export function touchesRocket(x: number, y: number, angle: number, objectX: number, objectY: number, radius: number) {
  const dx = objectX - x, dy = objectY - y
  const across = dx * Math.cos(angle) + dy * Math.sin(angle)
  const along = -dx * Math.sin(angle) + dy * Math.cos(angle)
  const nearest = Math.max(-24, Math.min(22, along))
  return Math.hypot(across, along - nearest) < radius + 8
}
