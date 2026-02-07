<template>
  <div class="custom-cursor-container fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
    <!-- Main Outer Ring -->
    <div 
      ref="cursorOuter" 
      class="fixed w-10 h-10 border border-accent/40 rounded-full transition-transform duration-150 ease-out flex items-center justify-center"
      style="transform: translate(-50%, -50%)"
    >
      <!-- Inner Diagnostic Crosshair -->
      <div class="w-1 h-4 bg-accent/20 absolute top-0 left-1/2 -translate-x-1/2"></div>
      <div class="w-1 h-4 bg-accent/20 absolute bottom-0 left-1/2 -translate-x-1/2"></div>
      <div class="h-1 w-4 bg-accent/20 absolute left-0 top-1/2 -translate-y-1/2"></div>
      <div class="h-1 w-4 bg-accent/20 absolute right-0 top-1/2 -translate-y-1/2"></div>
    </div>

    <!-- Inner Dot -->
    <div 
      ref="cursorInner" 
      class="fixed w-1.5 h-1.5 bg-accent rounded-full transition-transform duration-75 ease-out"
      style="transform: translate(-50%, -50%)"
    ></div>

    <!-- Coordinate Text (Scientific feel) -->
    <div 
      ref="cursorText" 
      class="fixed text-[8px] font-mono text-accent/60 whitespace-nowrap opacity-0 transition-opacity duration-300 pointer-events-none"
    >
      [X:{{ Math.round(posX) }}, Y:{{ Math.round(posY) }}]
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'

const cursorOuter = ref(null)
const cursorInner = ref(null)
const cursorText = ref(null)

const posX = ref(0)
const posY = ref(0)

const onMouseMove = (e) => {
  posX.value = e.clientX
  posY.value = e.clientY

  // Follow immediately for the dot
  gsap.to(cursorInner.value, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.1,
    ease: "power2.out"
  })

  // Slower follow for the diagnostic ring
  gsap.to(cursorOuter.value, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.3,
    ease: "power3.out"
  })

  // Text tag
  gsap.to(cursorText.value, {
    x: e.clientX + 20,
    y: e.clientY + 20,
    opacity: 0.6,
    duration: 0.2
  })
}

const onMouseDown = () => {
  gsap.to(cursorOuter.value, {
    scale: 0.8,
    borderWidth: "2px",
    duration: 0.2
  })
}

const onMouseUp = () => {
  gsap.to(cursorOuter.value, {
    scale: 1,
    borderWidth: "1px",
    duration: 0.2
  })
}

// Visual Haptic Feedback
const handleGlobalClick = (e) => {
  const target = e.target.closest('.haptic-btn')
  if (target) {
    gsap.to(target, {
      x: i => Math.random() * 2 - 1,
      y: i => Math.random() * 2 - 1,
      duration: 0.05,
      repeat: 3,
      yoyo: true,
      clearProps: "x,y"
    })
  }
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('click', handleGlobalClick)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mousedown', onMouseDown)
  window.removeEventListener('mouseup', onMouseUp)
  window.removeEventListener('click', handleGlobalClick)
})
</script>

<style scoped>
.custom-cursor-container {
  mix-blend-mode: difference;
}
</style>
