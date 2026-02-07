<template>
  <section ref="citySection" class="py-24 bg-primary-dark relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10 pointer-events-none">
      <header class="mb-12">
        <span class="text-accent font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">Regional_Infrastructure_Impact</span>
        <h2 class="text-3xl md:text-5xl text-white font-title font-bold uppercase tracking-tighter">
          Douala <span class="text-accent">Digital Twin</span>
        </h2>
        <div class="h-1 w-20 bg-accent mt-4"></div>
      </header>
      
      <div class="lg:w-1/3 space-y-6">
        <p class="text-secondary/60 text-sm leading-relaxed">
          Visualisation temps réel des contributions du CRGM au développement structurel de la ville. Survolez les secteurs pour analyser l'impact industriel.
        </p>
        
        <button 
          @click="toggleManual" 
          class="flex items-center space-x-3 bg-accent/20 hover:bg-accent/40 border border-accent/40 px-6 py-3 rounded-indust text-white transition-all haptic-btn pointer-events-auto"
        >
          <i :class="isManual ? 'fas fa-mouse-pointer' : 'fas fa-scroll'"></i>
          <span class="text-[10px] font-mono uppercase tracking-widest">{{ isManual ? 'DÉSACTIVER NAVIGATION MANUELLE' : 'ACTIVER NAVIGATION MANUELLE' }}</span>
        </button>

        <div class="space-y-4">
           <div v-for="(impact, i) in impacts" :key="i" class="p-4 border-l border-accent/20 bg-white/5 hover:bg-white/10 transition-colors group/item pointer-events-auto cursor-pointer" @click="focusNode(impact)">
              <div class="text-accent font-mono text-[8px] uppercase mb-1 flex justify-between items-center">
                 <span>{{ impact.id }}</span>
                 <i class="fas fa-crosshairs opacity-0 group-hover/item:opacity-100 transition-opacity"></i>
              </div>
              <div class="text-white font-title text-[10px] font-bold uppercase">{{ impact.name }}</div>
              <p class="text-[8px] text-white/40 mt-1 leading-tight opacity-0 group-hover/item:opacity-100 transition-opacity">{{ impact.desc }}</p>
           </div>
        </div>
      </div>
    </div>

    <!-- Navigation Help Tooltip -->
    <div v-if="isManual" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none text-center">
       <div class="bg-primary/90 border border-accent/40 p-4 rounded-indust backdrop-blur-md animate-pulse">
          <div class="text-accent font-mono text-[10px] mb-2 uppercase">Mode Navigation Libre</div>
          <div class="text-white/60 text-[9px] uppercase tracking-widest">[CLIC DROIT : PAN] | [CLIC GAUCHE : ORBIT] | [SCROLL : ZOOM]</div>
       </div>
    </div>

    <!-- 3D City Viewport -->
    <div ref="canvasContainer" class="absolute inset-0 z-0 opacity-40" :class="{'pointer-events-auto cursor-all-scroll': isManual}"></div>

    <!-- Floating HUD Controls -->
    <div class="absolute bottom-12 right-12 z-20 flex space-x-6">
       <div class="bg-primary/80 backdrop-blur-md border border-white/10 p-6 rounded-indust">
          <div class="text-white/40 font-mono text-[8px] mb-2 uppercase tracking-widest">Global_Status</div>
          <div class="flex items-end space-x-2">
             <div class="text-2xl text-white font-bold">98.4%</div>
             <div class="text-accent font-mono text-[8px] mb-1">OPTIMIZED</div>
          </div>
       </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'

const citySection = ref(null)
const canvasContainer = ref(null)
const isManual = ref(false)

const impacts = [
  { id: 'NODE_WOURI', name: 'Optimisation Structurelle Pont du Wouri', x: 2, z: -1, desc: 'Analyse vibratoire haute fidélité pour la maintenance prédictive.' },
  { id: 'NODE_BONA', name: 'Ecosystème Industriel Bonabéri', x: -3, z: 2, desc: 'Centralisation des flux logistiques via jumeaux numériques.' },
  { id: 'NODE_LOGB', name: 'Centrale Énergétique Logbaba', x: 4, z: 1.5, desc: 'Modélisation thermodynamique pour le rendement turbine.' },
  { id: 'NODE_PORT', name: 'Logistique Robotisée Port Douala', x: 0, z: -4, desc: 'Automatisation des terminaux de levage via computer vision.' }
]

let scene, camera, renderer, cityGroup, rafId, controls

const toggleManual = () => {
  isManual.value = !isManual.value
  controls.enabled = isManual.value
  if (isManual.value) {
    gsap.killTweensOf(camera.position)
  } else {
    setupScrollTrigger()
  }
}

const focusNode = (impact) => {
  if (!isManual.value) toggleManual()
  gsap.to(camera.position, {
    x: impact.x + 5,
    y: 5,
    z: impact.z + 5,
    duration: 1.5,
    ease: "power2.inOut",
    onUpdate: () => camera.lookAt(impact.x, 2, impact.z)
  })
}

onMounted(() => {
  initThree()
  animate()
  setupScrollTrigger()
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  renderer?.dispose()
  controls?.dispose()
})

const initThree = () => {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, canvasContainer.value.clientWidth / canvasContainer.value.clientHeight, 0.1, 1000)
  camera.position.set(15, 15, 15)

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(canvasContainer.value.clientWidth, canvasContainer.value.clientHeight)
  renderer.setPixelRatio(1)
  canvasContainer.value.appendChild(renderer.domElement)

  controls = new OrbitControls(camera, renderer.domElement)
  controls.enabled = false
  controls.enableDamping = true

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)

  const directionalLight = new THREE.DirectionalLight(0xe67e22, 1)
  directionalLight.position.set(5, 10, 7)
  scene.add(directionalLight)

  cityGroup = new THREE.Group()

  const gridHelper = new THREE.GridHelper(30, 30, 0xe67e22, 0x34495e)
  gridHelper.position.y = -0.5
  cityGroup.add(gridHelper)

  const boxGeo = new THREE.BoxGeometry(1, 1, 1)
  const matNormal = new THREE.MeshStandardMaterial({ 
    color: 0x34495e, 
    transparent: true, 
    opacity: 0.8 
  })
  const matLab = new THREE.MeshStandardMaterial({ 
    color: 0xE67E22,
    emissive: 0xE67E22,
    emissiveIntensity: 0.5
  })

  for(let i = -10; i < 10; i += 2) {
    for(let j = -10; j < 10; j += 2) {
      if(Math.random() > 0.3) {
        const height = Math.random() * 4 + 1
        const b = new THREE.Mesh(boxGeo, matNormal)
        b.scale.set(1, height, 1)
        b.position.set(i + Math.random(), height/2 - 0.5, j + Math.random())
        cityGroup.add(b)
      }
    }
  }

  impacts.forEach(impact => {
    const marker = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 10, 8), matLab)
    marker.position.set(impact.x, 5, impact.z)
    cityGroup.add(marker)
  })

  scene.add(cityGroup)
}

const animate = () => {
  rafId = requestAnimationFrame(animate)
  if (isManual.value) {
    controls.update()
  } else {
    cityGroup.rotation.y += 0.001
  }
  renderer.render(scene, camera)
}

const setupScrollTrigger = () => {
  if (isManual.value) return
  gsap.to(camera.position, {
    x: -5,
    y: 15,
    z: 20,
    scrollTrigger: {
      trigger: citySection.value,
      start: "top bottom",
      end: "bottom top",
      scrub: 1
    }
  })
}
</script>
