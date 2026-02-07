<template>
  <section ref="toolsSection" class="py-24 bg-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <header class="mb-20">
        <span class="text-accent font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">Industrial_Software_Suite</span>
        <h2 class="text-3xl md:text-5xl text-primary font-title font-bold uppercase tracking-tighter">
          Écosystème <span class="text-accent">Numérique</span>
        </h2>
        <div class="h-1 w-20 bg-accent mt-4"></div>
      </header>

      <div class="space-y-32">
        <div 
          v-for="(tool, index) in tools" 
          :key="index"
          class="tool-item grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          :class="index % 2 !== 0 ? 'lg:direction-rtl' : ''"
        >
          <!-- 3D Result Viewport -->
          <div 
            :class="index % 2 !== 0 ? 'lg:order-2' : ''" 
            class="relative aspect-square bg-slate-50 border border-slate-100 rounded-indust overflow-hidden group"
          >
            <div :id="`canvas-${index}`" class="w-full h-full cursor-crosshair"></div>
            
            <!-- AR Hotspots -->
            <ArHotspots :hotspots="getHotspots(tool.type)" />

            <!-- Technical Overlay -->
            <div class="absolute inset-0 pointer-events-none border-[1px] border-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <div class="absolute top-4 left-4 font-mono text-[8px] text-accent">SIM_PROCES_v4.2</div>
               <div class="absolute bottom-4 right-4 font-mono text-[8px] text-accent uppercase">{{ tool.name }}_ENGINE_ACTIVE</div>
            </div>
          </div>

          <!-- Tool Info -->
          <div :class="index % 2 !== 0 ? 'lg:order-1' : ''" class="space-y-6 tool-info opacity-0 translate-y-10">
            <div class="text-accent font-mono text-xs uppercase tracking-widest">{{ tool.tag }}</div>
            <h3 class="text-3xl font-bold text-primary uppercase tracking-tight">{{ tool.name }}</h3>
            <p class="text-secondary/70 leading-relaxed text-lg">
              {{ tool.description }}
            </p>
            <div class="flex flex-wrap gap-3">
               <span v-for="spec in tool.specs" :key="spec" class="px-3 py-1 bg-gray-50 border border-slate-100 text-[10px] font-mono text-primary/60 uppercase">
                 {{ spec }}
               </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ArHotspots from '@/components/common/ArHotspots.vue'

gsap.registerPlugin(ScrollTrigger)

const toolsSection = ref(null)
const engines = []

const getHotspots = (type) => {
  const data = {
    gear: [
      { x: 30, y: 30, tag: 'NODE_ALPHA', title: 'Torsional Stress', data: '78.4 MPa @ 2.5 rad/s' },
      { x: 70, y: 60, tag: 'NODE_BETA', title: 'Grid Precision', data: 'ISO-2768 Fine Tolerance' }
    ],
    stress: [
      { x: 50, y: 40, tag: 'HEAT_ZONE', title: 'Thermal Flux', data: 'Gradient: +4.2°C/mm' },
      { x: 40, y: 70, tag: 'LOAD_PT', title: 'Vector Magnitude', data: 'Dir: <0,1,0> | Mag: 500N' }
    ],
    assembly: [
      { x: 45, y: 25, tag: 'COLLISION', title: 'Clearance Check', data: 'Gap: 0.15mm | OK' },
      { x: 60, y: 65, tag: 'DOF', title: 'Rotational Pivot', data: 'Range: -15° to +95°' }
    ],
    data: [
      { x: 20, y: 50, tag: 'FFT_PEAK', title: 'Frequency Node', data: 'Hz: 24.5 | Amp: 0.82' },
      { x: 80, y: 30, tag: 'SIG_STRENGTH', title: 'SNR Ratio', data: '22.4dB | Status: NOMINAL' }
    ]
  }
  return data[type] || []
}

const tools = [
  {
    name: 'AutoCAD Mechanical',
    tag: 'Design & Drafting',
    description: 'Modélisation de précision pour les composants mécaniques complexes. Nous utilisons AutoCAD pour la génération de plans d\'exécution ISO et la conception de gabarits industriels.',
    specs: ['ISO Standards', '3D Wireframe', 'CAD/CAM Export'],
    type: 'gear'
  },
  {
    name: 'Abaqus FEA',
    tag: 'Simulation & Analyse',
    description: 'Analyse par éléments finis (FEA) pour valider la résistance structurelle et le comportement thermique des matériaux sous contraintes extrêmes.',
    specs: ['Stress Analysis', 'Thermal Fatigue', 'Non-linear Dynamics'],
    type: 'stress'
  },
  {
    name: 'SolidWorks',
    tag: 'Engineering Suite',
    description: 'Conception d\'assemblages robotisés et simulation cinématique. SolidWorks permet une visualisation réaliste des interactions mécaniques avant prototypage.',
    specs: ['Assembly Design', 'Motion Study', 'Flow Simulation'],
    type: 'assembly'
  },
  {
    name: 'MATLAB / Simulink',
    tag: 'Computing & AI',
    description: 'Traitement de données algorithmiques et modélisation de systèmes de contrôle. Essentiel pour nos recherches en intelligence artificielle appliquée à la mécanique.',
    specs: ['Signal Processing', 'Control Systems', 'Data Science'],
    type: 'data'
  }
]

onMounted(() => {
  tools.forEach((tool, i) => {
    initToolScene(i, tool.type)
  })

  // Animate Info on Scroll
  document.querySelectorAll('.tool-info').forEach((info) => {
    gsap.to(info, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: info,
        start: "top 85%"
      }
    })
  })
})

onUnmounted(() => {
  engines.forEach(engine => {
    engine.renderer.dispose()
    cancelAnimationFrame(engine.rafId)
  })
})

const initToolScene = (index, type) => {
  const container = document.getElementById(`canvas-${index}`)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000)
  camera.position.z = 5

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(container.clientWidth, container.clientHeight)
  renderer.setPixelRatio(1)
  container.appendChild(renderer.domElement)

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
  scene.add(ambientLight)

  const pointLight = new THREE.PointLight(0xe67e22, 1)
  pointLight.position.set(5, 5, 5)
  scene.add(pointLight)

  let mesh
  if (type === 'gear') {
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16)
    const material = new THREE.MeshStandardMaterial({ color: 0x7f8c8d, wireframe: true })
    mesh = new THREE.Mesh(geometry, material)
  } else if (type === 'stress') {
    const geometry = new THREE.SphereGeometry(1.2, 32, 32)
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x2c3e50,
      emissive: 0xe67e22,
      emissiveIntensity: 0.2
    })
    mesh = new THREE.Mesh(geometry, material)
  } else if (type === 'assembly') {
    mesh = new THREE.Group()
    for(let i=0; i<3; i++) {
        const g = new THREE.BoxGeometry(1 + i*0.5, 1 + i*0.5, 1 + i*0.5)
        const m = new THREE.MeshStandardMaterial({ color: 0x34495e, wireframe: true, opacity: 0.3, transparent: true })
        mesh.add(new THREE.Mesh(g, m))
    }
  } else {
    const geometry = new THREE.PlaneGeometry(3, 3, 32, 32)
    const material = new THREE.MeshStandardMaterial({ color: 0xe67e22, wireframe: true })
    mesh = new THREE.Mesh(geometry, material)
  }

  scene.add(mesh)

  let isVisible = false
  const observer = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting
  }, { threshold: 0.1 })
  observer.observe(container)

  const engine = { renderer, rafId: null }
  engines.push(engine)

  const animate = () => {
    if (isVisible) {
      if (type === 'data' && mesh.geometry.type === 'PlaneGeometry') {
        const time = Date.now() * 0.002
        const pos = mesh.geometry.attributes.position
        for(let i=0; i<pos.count; i++) {
            const x = pos.getX(i)
            const y = pos.getY(i)
            pos.setZ(i, Math.sin(x + time) * 0.5)
        }
        pos.needsUpdate = true
      }
      mesh.rotation.y += 0.01
      mesh.rotation.x += 0.005
      renderer.render(scene, camera)
    }
    engine.rafId = requestAnimationFrame(animate)
  }
  animate()
}
</script>
