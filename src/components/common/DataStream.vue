<template>
  <div class="data-stream-container fixed inset-0 pointer-events-none opacity-5 z-[-1] overflow-hidden">
    <canvas ref="canvas" class="w-full h-full"></canvas>
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue'

const canvas = ref(null)
let ctx, columns, drops, rafId

const fontSize = 10
const chars = "01ABCDEF" // Hex-style industrial data

const init = () => {
  columns = Math.floor(window.innerWidth / fontSize)
  drops = Array(columns).fill(1)
  canvas.value.width = window.innerWidth
  canvas.value.height = window.innerHeight
}

const draw = () => {
  ctx.fillStyle = "rgba(26, 37, 47, 0.1)"
  ctx.fillRect(0, 0, canvas.value.width, canvas.value.height)

  ctx.fillStyle = "#E67E22"
  ctx.font = fontSize + "px monospace"

  for (let i = 0; i < drops.length; i++) {
    const text = chars.charAt(Math.floor(Math.random() * chars.length))
    ctx.fillText(text, i * fontSize, drops[i] * fontSize)

    if (drops[i] * fontSize > canvas.value.height && Math.random() > 0.975) {
      drops[i] = 0
    }
    drops[i]++
  }
}

const loop = () => {
  draw()
  rafId = requestAnimationFrame(loop)
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  init()
  loop()
  window.addEventListener('resize', init)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  window.removeEventListener('resize', init)
})
</script>
