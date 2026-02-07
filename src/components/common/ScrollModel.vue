<template>
  <div ref="scrollContainer" class="w-full h-screen bg-primary-dark/40 relative flex items-center justify-center pointer-events-none">
    <div ref="canvasContainer" class="w-full h-full absolute inset-0"></div>
    
    <!-- Floating Technical Annotations -->
    <div class="absolute inset-0 z-10 p-20 flex flex-col justify-between pointer-events-none">
       <div 
        v-for="(note, i) in annotations" 
        :key="i"
        :ref="el => annotationRefs[i] = el"
        class="bg-accent/10 backdrop-blur-md border border-accent/20 p-4 w-48 opacity-0 translate-y-10"
        :style="note.style"
       >
          <div class="text-accent font-mono text-[8px] mb-1">DATA_REF: {{ note.ref }}</div>
          <div class="text-white font-title text-[10px] font-bold uppercase mb-2">{{ note.title }}</div>
          <p class="text-secondary/60 text-[8px] leading-tight">{{ note.desc }}</p>
       </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const scrollContainer = ref(null)
const canvasContainer = ref(null)
const annotationRefs = ref([])

let scene, camera, renderer, model, rafId, isVisible = false

const annotations = [
  { ref: 'CORE_VALVE', title: 'Injection Haute Pression', desc: 'Optimisation du débit hydrogène via micro-vortex.', style: { top: '20%', right: '10%' } },
  { ref: 'HEAT_EX', title: 'Échangeur Thermique', desc: 'Gestion de la fatigue thermique des alliages.', style: { bottom: '25%', left: '15%' } }
]

onMounted(() => {
  initThree()
  setupScrollAnimation()
  setupVisibilityObserver()
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  renderer?.dispose()
  ScrollTrigger.getAll().forEach(st => st.kill())
})

const setupVisibilityObserver = () => {
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting
    if (isVisible) animate()
    else cancelAnimationFrame(rafId)
  }, { threshold: 0.1 })
  
  if (scrollContainer.value) observer.observe(scrollContainer.value)
}

const initThree = () => {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(50, canvasContainer.value.clientWidth / canvasContainer.value.clientHeight, 0.1, 1000)
  camera.position.z = 8

  renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true })
  renderer.setSize(canvasContainer.value.clientWidth, canvasContainer.value.clientHeight)
  renderer.setPixelRatio(1)
  canvasContainer.value.appendChild(renderer.domElement)

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
  scene.add(ambientLight)

  const dirLight = new THREE.DirectionalLight(0xe67e22, 1)
  dirLight.position.set(5, 5, 5)
  scene.add(dirLight)

  model = new THREE.Group()
  const geometry = new THREE.CylinderGeometry(1, 1, 0.5, 32)
  const material = new THREE.MeshStandardMaterial({ 
    color: 0x7f8c8d, 
    metalness: 0.8, 
    roughness: 0.2
  })

  for(let i = 0; i < 6; i++) {
    const layer = new THREE.Mesh(geometry, material)
    layer.position.y = (i - 2.5) * 0.6
    layer.scale.set(1 - i * 0.1, 1, 1 - i * 0.1)
    model.add(layer)
  }
  
  scene.add(model)
}

const animate = () => {
  if (!isVisible) return
  rafId = requestAnimationFrame(animate)
  renderer.render(scene, camera)
}

const setupScrollAnimation = () => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: scrollContainer.value,
      start: "top top",
      end: "+=200%",
      scrub: 1,
      pin: true,
      anticipatePin: 1
    }
  })

  tl.to(model.rotation, { y: Math.PI * 2, duration: 2 })

  model.children.forEach((child, i) => {
    tl.to(child.position, {
      y: (i - 2.5) * 2.5,
      duration: 3
    }, 2)
  })

  tl.to(camera.position, { z: 4, y: 1.5, duration: 3 }, 5)
  tl.to(model.rotation, { x: 0.5, z: 0.2, duration: 3 }, 5)
  
  annotationRefs.value.forEach((el, i) => {
    if (el) {
      tl.to(el, { opacity: 1, y: 0, duration: 1 }, 7 + i)
    }
  })
}
</script>
