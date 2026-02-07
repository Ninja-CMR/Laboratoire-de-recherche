<template>
  <div class="core-singularity bg-black min-h-[500vh] w-full relative">
    <!-- Fixed Background Canvas -->
    <div ref="canvasContainer" class="fixed inset-0 z-0"></div>
    
    <!-- Background Technical Noise -->
    <div class="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] select-none text-[8px] font-mono p-10 overflow-hidden leading-tight">
       <div v-for="n in 50" :key="n" class="mb-4">
          0x{{ Math.random().toString(16).slice(2, 10).toUpperCase() }}_PHYS_PROC_INIT_{{ n }}...
          ST_MATRIX_CALIB: {{ (Math.random()*100).toFixed(4) }}% | ST_ENTROPY_LVL: STABLE
       </div>
    </div>

    <!-- UI Climax Content - Section 1: The Core -->
    <section class="h-screen flex items-center justify-center relative z-10">
       <div class="text-center px-6 reveal-climax opacity-0 translate-y-10">
          <span class="text-accent font-mono text-sm tracking-[0.6em] uppercase mb-4 block">The_Physical_Limit_Reached</span>
          <h1 class="text-5xl md:text-8xl text-white font-title font-bold tracking-tightest uppercase mb-6 leading-none">
             Cœur de <span class="text-accent underline decoration-[2px] underline-offset-8">Singularité</span>
          </h1>
          <p class="text-secondary/40 font-mono text-xs max-w-lg mx-auto uppercase tracking-widest leading-loose">
             Au-delà de la recherche, nous transcendons la matière. <br/>
             Le génie mécanique rencontre l'infini.
          </p>
       </div>
    </section>

    <!-- Section 2: Conceptual Breakdown - Singularity -->
    <section class="h-screen flex items-center justify-start px-20 relative z-10 concept-section">
       <div class="max-w-2xl space-y-8">
          <div class="flex items-center space-x-4">
             <div class="h-[1px] w-20 bg-accent"></div>
             <span class="text-accent font-mono text-xs uppercase tracking-[0.3em]">Concept_01: SINGULARITÉ</span>
          </div>
          <h2 class="text-4xl md:text-6xl text-white font-title font-bold uppercase">L'Union de l'Homme et de la Machine</h2>
          <p class="text-secondary/60 text-lg leading-relaxed">
             La singularité technologique au CRGM n'est pas une fin, mais un nouveau départ. C'est le point où l'intelligence artificielle et la mécanique de précision fusionnent pour résoudre des problèmes autrefois insolubles. Chaque calcul nous rapproche d'une autonomie industrielle totale.
          </p>
          <div class="grid grid-cols-2 gap-8 pt-8 font-mono text-[10px] text-accent/40 uppercase">
             <div>>_ALGO_SYNC: 100%</div>
             <div>>_NEURAL_LINK: ACTIVE</div>
          </div>
       </div>
    </section>

    <!-- Section 3: Self-Transcendence -->
    <section class="h-screen flex items-center justify-end px-20 relative z-10 concept-section">
       <div class="max-w-2xl space-y-8 text-right">
          <div class="flex items-center justify-end space-x-4">
             <span class="text-accent font-mono text-xs uppercase tracking-[0.3em]">Concept_02: DÉPASSEMENT</span>
             <div class="h-[1px] w-20 bg-accent"></div>
          </div>
          <h2 class="text-4xl md:text-6xl text-white font-title font-bold uppercase">Brisez vos Limites Structurelles</h2>
          <p class="text-secondary/60 text-lg leading-relaxed ml-auto">
             Comme un alliage forgé dans les conditions les plus extrêmes, le chercheur du CRGM se fortifie par l'adversité. Le dépassement de soi est notre carburant. Ne vous contentez pas d'apprendre ; devenez l'architecte du futur. Votre potentiel est la seule ressource inépuisable.
          </p>
          <div class="inline-block border border-accent/20 p-4 bg-accent/5">
             <span class="text-white font-mono text-xs uppercase tracking-widest">LIMIT_OVERRIDE_EXECUTED</span>
          </div>
       </div>
    </section>

    <!-- Section 4: Motivation & Vision -->
    <section class="h-screen flex items-center justify-center relative z-10">
       <div class="max-w-3xl text-center space-y-12">
          <header>
             <span class="text-accent font-mono text-xs uppercase tracking-[0.5em] mb-4 block">VOTRE_HÉRITAGE</span>
             <h2 class="text-4xl md:text-7xl text-white font-title font-bold uppercase tracking-tighter">Bâtissons le <span class="text-accent">Monde</span> de Demain</h2>
          </header>
          <p class="text-secondary/40 text-xl leading-relaxed italic">
             "Le véritable génie n'est pas dans la machine, mais dans la volonté de celui qui la conçoit pour servir l'humanité."
          </p>
          
          <!-- Return Trigger -->
          <router-link to="/" class="group relative inline-flex items-center space-x-6 mt-12 haptic-btn">
             <div class="w-12 h-[1px] bg-accent group-hover:w-24 transition-all duration-700"></div>
             <span class="text-white font-mono text-[10px] uppercase tracking-[0.4em] group-hover:text-accent transition-colors">Réintégrer la Réalité</span>
          </router-link>
       </div>
    </section>

    <!-- Edge Vignette -->
    <div class="fixed inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(230,126,34,0.15)] opacity-50 z-20"></div>
    <!-- Technical Scanlines -->
    <div class="fixed inset-0 pointer-events-none opacity-20 mix-blend-color-dodge data-lines z-20"></div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const canvasContainer = ref(null)
let scene, camera, renderer, coreEntity, rafId, particles

onMounted(() => {
  window.scrollTo(0, 0)
  initSingularity()
  animateSingularity()
  setupScrollAnimations()
  setTimeout(() => ScrollTrigger.refresh(), 500)
})

const initSingularity = () => {
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 12

  renderer = new THREE.WebGLRenderer({ 
    antialias: true, 
    alpha: true,
    powerPreference: "high-performance" 
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  canvasContainer.value.appendChild(renderer.domElement)

  // Floating Quantum Core (Optimized Detail)
  const geometry = new THREE.IcosahedronGeometry(3, 4)
  const material = new THREE.MeshStandardMaterial({ 
    color: 0xE67E22, wireframe: true, transparent: true, opacity: 0.8, emissive: 0xE67E22, emissiveIntensity: 1
  })
  coreEntity = new THREE.Mesh(geometry, material)
  scene.add(coreEntity)

  // Surround with data particles (Optimized Count)
  const pCount = 3000
  const pGeo = new THREE.BufferGeometry()
  const pPos = new Float32Array(pCount * 3)
  for(let i=0; i<pCount*3; i++) pPos[i] = (Math.random() - 0.5) * 60
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
  const pMat = new THREE.PointsMaterial({ size: 0.03, color: 0xffffff, transparent: true, opacity: 0.5 })
  particles = new THREE.Points(pGeo, pMat)
  scene.add(particles)

  const light = new THREE.PointLight(0xffffff, 2)
  light.position.set(10, 10, 10)
  scene.add(light)
  scene.add(new THREE.AmbientLight(0x111111))
}

const animateSingularity = () => {
  rafId = requestAnimationFrame(animateSingularity)
  coreEntity.rotation.y += 0.002
  coreEntity.rotation.z += 0.003
  
  const time = Date.now() * 0.001
  coreEntity.scale.set(
    1 + Math.sin(time) * 0.05,
    1 + Math.sin(time * 0.8) * 0.05,
    1 + Math.sin(time * 1.2) * 0.05
  )
  
  renderer.render(scene, camera)
}

const setupScrollAnimations = () => {
  // Reveal Intro
  gsap.to('.reveal-climax', {
    opacity: 1, y: 0, duration: 2, ease: "power4.out",
    scrollTrigger: { trigger: '.reveal-climax', start: "top 80%" }
  })

  // Animate Concept Sections
  document.querySelectorAll('.concept-section').forEach((section) => {
    gsap.from(section.children[0], {
       opacity: 0, x: section.classList.contains('justify-end') ? 50 : -50,
       duration: 1.5, ease: "power3.out",
       scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "top 20%",
          scrub: true
       }
    })
  })

  // Core reaction to scroll
  gsap.to(coreEntity.scale, {
     x: 2.5, y: 2.5, z: 2.5,
     scrollTrigger: {
        trigger: ".core-singularity",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
     }
  })

  gsap.to(camera.position, {
     z: 6,
     scrollTrigger: {
        trigger: ".core-singularity",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
     }
  })

  gsap.to(coreEntity.rotation, {
     y: Math.PI * 4,
     scrollTrigger: {
        trigger: ".core-singularity",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
     }
  })
}

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  renderer?.dispose()
  ScrollTrigger.getAll().forEach(t => t.kill())
})
</script>

<style scoped>
.data-lines {
  background: repeating-linear-gradient(
    transparent,
    transparent 2px,
    rgba(255, 255, 255, 0.05) 2px,
    rgba(255, 255, 255, 0.05) 3px
  );
}
</style>
