<template>
  <div ref="sentinelContainer" class="fixed top-32 right-12 z-[90] pointer-events-none hidden lg:block">
    <div ref="canvasContainer" class="w-32 h-32 relative">
       <!-- AI Intelligence Shield/Ring -->
       <div class="absolute inset-0 border border-accent/20 rounded-full animate-ping opacity-20" style="animation-duration: 4s;"></div>
       <div class="absolute inset-2 border border-accent/40 rounded-full border-dashed animate-spin-slow"></div>
       
       <!-- Technical Thoughts Bubble -->
       <div class="absolute -left-48 top-1/2 -translate-y-1/2 w-40 p-3 bg-primary/80 backdrop-blur-md border border-accent/20 rounded-indust opacity-0 translate-x-4 transition-all duration-500" :class="{'opacity-100 translate-x-0': showThought}">
           <div class="text-accent font-mono text-[7px] mb-1">SENTINEL_AI_v9: {{ activeTag }}</div>
           <p class="text-white/60 text-[8px] leading-tight font-mono uppercase">{{ activeThought }}</p>
       </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'

const canvasContainer = ref(null)
const showThought = ref(false)
const activeThought = ref('')
const activeTag = ref('IDLE')

let scene, camera, renderer, globe, rafId

const initThree = () => {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.z = 2.5
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(128, 128)
  canvasContainer.value.appendChild(renderer.domElement)

  const geometry = new THREE.IcosahedronGeometry(0.8, 1)
  const material = new THREE.MeshStandardMaterial({ 
    color: 0xE67E22, wireframe: true, emissive: 0xE67E22, emissiveIntensity: 0.5, transparent: true, opacity: 0.6
  })
  globe = new THREE.Mesh(geometry, material)
  scene.add(globe)

  const light = new THREE.PointLight(0xffffff, 1)
  light.position.set(2, 2, 2)
  scene.add(light)
}

const triggerThought = (tag, text) => {
  activeTag.value = tag
  activeThought.value = text
  showThought.value = true
  gsap.to(globe.scale, { x: 1.2, y: 1.2, z: 1.2, duration: 0.2, yoyo: true, repeat: 1 })
  setTimeout(() => showThought.value = false, 4000)
}

const handleInteraction = () => {
  const scrollPos = window.scrollY
  if (scrollPos > 500 && scrollPos < 1000) {
    triggerThought('ENG_MODE', 'ANALYSE_OPTIMISATION_STRUCTURELLE...')
  } else if (scrollPos > 2000) {
    triggerThought('CITY_NODE', 'SCAN_DOUALA_DIGITAL_TWIN_ACTIVE')
  }
}

onMounted(() => {
  initThree()
  const animate = () => {
    rafId = requestAnimationFrame(animate)
    globe.rotation.y += 0.005; globe.rotation.x += 0.002
    renderer.render(scene, camera)
  }
  animate()
  window.addEventListener('scroll', handleInteraction)
  // Random greeting
  setTimeout(() => triggerThought('ACCESS', 'PROTOCOLE_ASCENSION_INITIALISE'), 3000)
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  renderer?.dispose()
  window.removeEventListener('scroll', handleInteraction)
})
</script>

<style scoped>
.animate-spin-slow { animation: spin 10s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
</style>
