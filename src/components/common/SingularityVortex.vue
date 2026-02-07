<template>
  <transition name="vortex-fade">
    <div v-if="isActive" class="fixed inset-0 z-[11000] bg-black overflow-hidden pointer-events-none">
      <div ref="canvasContainer" class="w-full h-full"></div>
      
      <!-- Glitchy Info Text -->
      <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div class="text-accent font-mono text-[10px] tracking-[1em] uppercase animate-pulse mb-4">Space_Time_Compression</div>
          <div class="text-white font-title font-bold text-4xl tracking-tighter uppercase glitch-text" data-text="TRANSCENDING_REALITY">TRANSCENDING_REALITY</div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as THREE from 'three'

const props = defineProps({
  isActive: Boolean
})

const canvasContainer = ref(null)
let scene, camera, renderer, tunnel, rafId

const initVortex = () => {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 5

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(window.innerWidth, window.innerHeight)
  canvasContainer.value.appendChild(renderer.domElement)

  // Create Particle Tunnel
  const points = []
  for (let i = 0; i < 5; i++) {
    points.push(new THREE.Vector3(0, 0, 2 * i))
  }
  
  // Create Main Tube
  const curve = new THREE.CatmullRomCurve3(points)
  const tunnelGeo = new THREE.TubeGeometry(curve, 100, 2, 8, false)
  const tunnelMat = new THREE.MeshBasicMaterial({ 
    color: 0xE67E22, wireframe: true, transparent: true, opacity: 0.1 
  })
  tunnel = new THREE.Mesh(tunnelGeo, tunnelMat)
  scene.add(tunnel)

  // Add Neon Streaks
  for (let i = 0; i < 8; i++) {
    const streakGeo = new THREE.TubeGeometry(curve, 100, 0.02, 3, false)
    const streakMat = new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xE67E22 : 0xffffff })
    const streak = new THREE.Mesh(streakGeo, streakMat)
    streak.rotation.z = (Math.PI / 4) * i
    streak.position.x = Math.sin(i) * 0.5
    streak.position.y = Math.cos(i) * 0.5
    scene.add(streak)
  }

  // Frantic Particles
  const starGeo = new THREE.BufferGeometry()
  const starCount = 4000
  const posArray = new Float32Array(starCount * 3)
  for(let i=0; i<starCount*3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3))
  const starMat = new THREE.PointsMaterial({ size: 0.01, color: 0xffffff, transparent: true, opacity: 0.8 })
  const stars = new THREE.Points(starGeo, starMat)
  scene.add(stars)

  animateVortex()
}

const animateVortex = () => {
  rafId = requestAnimationFrame(animateVortex)
  tunnel.rotation.z += 0.08
  scene.children.forEach(child => {
    if (child instanceof THREE.Mesh) child.rotation.z += 0.1
  })
  camera.position.z -= 0.2
  camera.fov = 75 + Math.sin(Date.now() * 0.01) * 10
  camera.updateProjectionMatrix()
  
  if (camera.position.z < -4) camera.position.z = 5
  renderer.render(scene, camera)
}

watch(() => props.isActive, (newVal) => {
  if (newVal) {
    setTimeout(initVortex, 100)
  } else {
    cancelAnimationFrame(rafId)
    renderer?.dispose()
  }
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  renderer?.dispose()
})
</script>

<style scoped>
.vortex-fade-enter-active, .vortex-fade-leave-active {
  transition: opacity 1s ease-in-out;
}
.vortex-fade-enter-from, .vortex-fade-leave-to {
  opacity: 0;
}
.glitch-text {
  position: relative;
}
.glitch-text::attr(data-text) {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
}
</style>
