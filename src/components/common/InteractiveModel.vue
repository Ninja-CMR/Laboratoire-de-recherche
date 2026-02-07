<template>
  <div ref="container" class="w-full h-[500px] bg-primary/20 relative rounded-indust overflow-hidden">
    <!-- UI Controls Overlay -->
    <div class="absolute top-6 left-6 z-10 space-y-2">
      <div class="text-[10px] font-mono text-accent uppercase tracking-[0.2em] mb-4">3D_RENDER_VIEWPORT</div>
      <button @click="resetCamera" class="control-btn">Reset Camera</button>
      <button @click="toggleExplode" class="control-btn">{{ isExploded ? 'Re-assemble' : 'Explode View' }}</button>
    </div>

    <!-- Instructions Overlay -->
    <div class="absolute bottom-6 right-6 z-10 text-[9px] font-mono text-white/40 text-right pointer-events-none">
      DRAG TO ROTATE<br/>SCROLL TO ZOOM
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-primary z-20">
       <div class="text-white font-mono text-xs animate-pulse">CARGEMENT DU MODÈLE...</div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const container = ref(null)
const loading = ref(true)
const isExploded = ref(false)

let scene, camera, renderer, controls, model

onMounted(() => {
  initThree()
  animate()
  loading.value = false
})

onUnmounted(() => {
  renderer?.dispose()
  scene?.clear()
})

const initThree = () => {
  scene = new THREE.Scene()
  
  camera = new THREE.PerspectiveCamera(75, container.value.clientWidth / container.value.clientHeight, 0.1, 1000)
  camera.position.z = 5

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(container.value.clientWidth, container.value.clientHeight)
  renderer.setPixelRatio(window.devicePixelRatio)
  container.value.appendChild(renderer.domElement)

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)

  const pointLight = new THREE.PointLight(0xe67e22, 1)
  pointLight.position.set(5, 5, 5)
  scene.add(pointLight)

  // Prototype Placeholder (Geometric shape representing the model)
  // In a real scenario, use GLTFLoader here
  const group = new THREE.Group()
  
  const geometry = new THREE.BoxGeometry(1, 1, 1)
  const material = new THREE.MeshStandardMaterial({ 
    color: 0xbdc3c7, 
    wireframe: true,
    emissive: 0x2c3e50,
    emissiveIntensity: 0.2
  })

  // Create "components" for explode view demo
  for (let i = 0; i < 5; i++) {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.y = (i - 2) * 1.2
    group.add(mesh)
  }

  model = group
  scene.add(model)

  // Controls
  controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  
  window.addEventListener('resize', onWindowResize)
}

const onWindowResize = () => {
  camera.aspect = container.value.clientWidth / container.value.clientHeight
  camera.updateProjectionMatrix()
  renderer.setSize(container.value.clientWidth, container.value.clientHeight)
}

const animate = () => {
  requestAnimationFrame(animate)
  controls.update()
  
  if (!isExploded.value) {
    model.rotation.y += 0.005
  }
  
  renderer.render(scene, camera)
}

const resetCamera = () => {
  camera.position.set(0, 0, 5)
  controls.reset()
}

const toggleExplode = () => {
  isExploded.value = !isExploded.value
  
  model.children.forEach((child, i) => {
    const targetY = isExploded.value ? (i - 2) * 2.5 : (i - 2) * 1.2
    import('gsap').then(({ default: gsap }) => {
      gsap.to(child.position, {
        y: targetY,
        duration: 1,
        ease: "power2.inOut"
      })
    })
  })
}
</script>

<style scoped>
.control-btn {
  @apply block w-full text-left bg-white/5 border border-white/10 hover:border-accent text-white px-4 py-2 font-mono text-[9px] uppercase tracking-widest transition-all backdrop-blur-sm;
}
</style>
