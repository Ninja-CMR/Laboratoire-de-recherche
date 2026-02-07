<template>
  <div class="doctoral-archives bg-primary min-h-screen">
    <Navbar />
    
    <main class="pt-32 pb-24 px-6 max-w-7xl mx-auto relative overflow-hidden">
      <!-- Background Data Grid -->
      <div class="absolute inset-0 opacity-[0.02] pointer-events-none data-grid"></div>

      <header class="mb-20 relative z-10">
        <div class="flex items-center space-x-4 mb-4">
           <span class="text-accent font-mono text-[10px] tracking-[0.4em] uppercase">Archive_Sector: PH.D_LAB</span>
           <div class="h-[1px] w-20 bg-accent/30"></div>
        </div>
        <h1 class="text-4xl md:text-6xl text-white font-title font-bold tracking-tighter uppercase mb-6">
          Doctorat & <span class="text-accent">Recherche de Pointe</span>
        </h1>
        <p class="text-secondary/60 text-lg max-w-2xl leading-relaxed">
          Portail de publication des thèses et travaux de recherche doctorale du CRGM. Exploration multidimensionnelle des avancées en génie mécanique.
        </p>
      </header>

      <!-- Publications Feed -->
      <div class="space-y-40">
        <section v-for="(thesis, index) in publications" :key="index" class="thesis-entry grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <!-- Left: 3D Visualization -->
          <div class="lg:col-span-7 relative group">
             <div class="aspect-video bg-white/[0.03] border border-white/10 rounded-indust overflow-hidden relative shadow-2xl">
                <div :id="`thesis-mesh-${index}`" class="w-full h-full cursor-pointer"></div>
                <!-- Technical Overlay -->
                <div class="absolute top-6 left-6 flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                   <div class="bg-primary/80 backdrop-blur-md border border-accent/20 p-3">
                      <div class="text-[8px] font-mono text-accent">SIM_RES: 8.4e-12</div>
                      <div class="text-[7px] text-white/40 uppercase">Molecular_Dynamics</div>
                   </div>
                </div>
             </div>
             <!-- Label Float -->
             <div class="absolute -bottom-6 -left-6 bg-accent/20 backdrop-blur-xl border border-accent/40 p-6 max-w-sm">
                <div class="text-accent font-mono text-[9px] uppercase mb-1">DATA_STREAM: SUCCESS</div>
                <h3 class="text-white font-title text-sm font-bold uppercase">{{ thesis.topic }}</h3>
             </div>
          </div>

          <!-- Right: Content & Author -->
          <div class="lg:col-span-5 space-y-8 lg:pl-10">
             <div class="space-y-4">
                <TextScramble :text="thesis.title" tag="h2" customClass="text-2xl md:text-3xl text-white font-title font-bold uppercase leading-tight" />
                <p class="text-secondary/60 text-sm leading-relaxed">
                  {{ thesis.abstract }}
                </p>
             </div>

             <!-- Author Card -->
             <div class="bg-white/[0.02] border border-white/5 p-6 rounded-indust hover:border-accent/30 transition-all group">
                <div class="flex items-center space-x-4 mb-4">
                   <div class="w-12 h-12 rounded-full border border-accent/40 bg-zinc-900 flex items-center justify-center text-accent text-xl overflow-hidden">
                      <i class="fas fa-user-graduate"></i>
                   </div>
                   <div>
                      <div class="text-white font-bold text-sm uppercase">{{ thesis.author }}</div>
                      <div class="text-accent font-mono text-[9px] uppercase">Chercheur Doctoral</div>
                   </div>
                </div>
                <p class="text-[10px] text-white/40 leading-tight italic">
                  "{{ thesis.authorBio }}"
                </p>
                <div class="mt-6 flex justify-between items-center pt-4 border-t border-white/5">
                   <span class="text-[8px] font-mono text-white/20">UIN: {{ thesis.uin }}</span>
                   <button class="text-accent text-[9px] font-bold uppercase tracking-widest hover:translate-x-2 transition-transform haptic-btn flex items-center">
                     Consulter la Thèse <i class="fas fa-chevron-right ml-2"></i>
                   </button>
                </div>
             </div>
          </div>
        </section>
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import TextScramble from '@/components/common/TextScramble.vue'

const publications = [
  {
    uin: 'DLA-2025-001',
    author: 'Dr. Marcelle Ebollo',
    authorBio: 'Spécialiste en nanomatériaux. Ses travaux portent sur la résilience des alliages aéronautiques en milieu équatorial.',
    title: 'Étude Dynamique des Matériaux Composites Thermoplastiques',
    topic: 'Analyse Moléculaire des Polymères',
    abstract: 'Cette thèse explore les mécanismes de rupture micro-structurelle dans les nouveaux composites à matrice thermoplastique recyclée. Simulation des liaisons inter-couches à haute température.'
  },
  {
    uin: 'DLA-2024-042',
    author: 'Ing. Jean-Paul Ngonga',
    authorBio: 'Chercheur en thermique industrielle. Pionnier de la valorisation de la biomasse pour la fonderie de précision au Cameroun.',
    title: 'Modélisation des Échanges Thermiques en Fonderie de Précision',
    topic: 'Thermodynamique Appliquée',
    abstract: 'Analyse numérique des flux de convection lors de la solidification des alliages légers. Optimisation du refroidissement pour zéro défaut de structure.'
  },
  {
    uin: 'DLA-2025-015',
    author: 'Dr. Sarah Toukam',
    authorBio: 'Expert en intelligence artificielle. Travaille sur l\'intégration de l\'apprentissage profond dans les systèmes de maintenance robotisée.',
    title: 'Systèmes de Maintenance Prédictive via IA Embarquée',
    topic: 'Robotique & Machine Learning',
    abstract: 'Développement d\'algorithmes d\'anticipation de fatigue mécanique basés sur l\'analyse acoustique en temps réel. Application aux turbines à gaz.'
  }
]

const engines = []

onMounted(() => {
  publications.forEach((pub, i) => {
    initThesisMesh(i, i % 2 === 0 ? 'lattice' : 'particle')
  })
})

const initThesisMesh = (index, type) => {
  const container = document.getElementById(`thesis-mesh-${index}`)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000)
  camera.position.z = 5

  const renderer = new THREE.WebGLRenderer({ 
    antialias: true, 
    alpha: true,
    powerPreference: "high-performance"
  })
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  container.appendChild(renderer.domElement)

  const group = new THREE.Group()
  const disposables = []

  if (type === 'lattice') {
    const geometry = new THREE.BoxGeometry(2, 2, 2, 2, 2, 2)
    const material = new THREE.MeshStandardMaterial({ color: 0xE67E22, wireframe: true })
    const mesh = new THREE.Mesh(geometry, material)
    group.add(mesh)
    disposables.push(geometry, material)
    
    const sphereGeo = new THREE.SphereGeometry(0.08, 8, 8)
    const sphereMat = new THREE.MeshStandardMaterial({ color: 0xffffff })
    disposables.push(sphereGeo, sphereMat)
    for(let i=0; i<30; i++) {
        const s = new THREE.Mesh(sphereGeo, sphereMat)
        s.position.set((Math.random()-0.5)*2.5, (Math.random()-0.5)*2.5, (Math.random()-0.5)*2.5)
        group.add(s)
    }
  } else {
    const geometry = new THREE.IcosahedronGeometry(1.5, 2)
    const material = new THREE.MeshStandardMaterial({ color: 0x34495e, wireframe: true, transparent: true, opacity: 0.3 })
    const mesh = new THREE.Mesh(geometry, material)
    group.add(mesh)
    disposables.push(geometry, material)
    
    const nGeo = new THREE.IcosahedronGeometry(1, 1)
    const nMat = new THREE.MeshStandardMaterial({ color: 0xE67E22, wireframe: true })
    const noiseMesh = new THREE.Mesh(nGeo, nMat)
    group.add(noiseMesh)
    disposables.push(nGeo, nMat)
  }

  scene.add(group)
  scene.add(new THREE.AmbientLight(0xffffff, 0.8))
  const light = new THREE.PointLight(0xe67e22, 1)
  light.position.set(5, 5, 5)
  scene.add(light)

  let isVisible = false
  new IntersectionObserver((entries) => isVisible = entries[0].isIntersecting).observe(container)

  const engine = { rafId: null, renderer, disposables }
  engines.push(engine)

  const animate = () => {
    if (isVisible) {
      group.rotation.y += 0.005
      group.rotation.x += 0.002
      renderer.render(scene, camera)
    }
    engine.rafId = requestAnimationFrame(animate)
  }
  animate()
}

onUnmounted(() => {
  engines.forEach(e => {
    cancelAnimationFrame(e.rafId)
    e.renderer.dispose()
    e.disposables.forEach(d => d.dispose())
  })
})
</script>

<style scoped>
.data-grid {
  background-image: 
    linear-gradient(rgba(230,126,34,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(230,126,34,0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}
</style>
