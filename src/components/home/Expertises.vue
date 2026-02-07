<template>
  <section class="py-24 bg-gray-50 relative overflow-hidden">
    <!-- Background Decoration -->
    <div class="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
      <svg viewBox="0 0 100 100" class="w-full h-full">
        <circle cx="50" cy="50" r="40" stroke="currentColor" fill="none" stroke-width="0.5" stroke-dasharray="2,2" />
        <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" stroke-width="0.2" />
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative">
      <!-- 3D Scroll Perspective -->
      <ScrollModel />

      <div class="mb-16">
        <h2 class="text-3xl md:text-4xl text-primary uppercase tracking-tighter mb-4">
          Nos <span class="text-accent">Expertises</span> Techniques
        </h2>
        <div class="h-1 w-20 bg-accent"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 expertises-grid">
        <div v-for="(item, index) in expertises" :key="index" 
          class="bg-white p-10 border border-slate-200 hover:border-accent transition-all duration-300 group relative expertise-card">
          
          <div class="w-16 h-16 mb-8 text-accent group-hover:scale-110 transition-transform duration-500 expertise-icon">
            <i :class="[item.icon, 'text-5xl']"></i>
          </div>
          
          <h3 class="text-xl font-bold text-primary mb-4 uppercase tracking-tight">{{ item.title }}</h3>
          <p class="text-secondary text-sm leading-relaxed mb-6">
            {{ item.description }}
          </p>
          
          <ul class="space-y-2">
            <li v-for="sub in item.subItems" :key="sub" class="text-[11px] font-mono text-primary/60 flex items-center space-x-2 uppercase tracking-wider sub-item">
              <span class="w-1.5 h-1.5 bg-accent/30 rounded-full"></span>
              <span>{{ sub }}</span>
            </li>
          </ul>

          <!-- Corner decoration -->
          <div class="absolute top-0 right-0 w-4 h-4 border-t border-r border-slate-100 group-hover:border-accent group-hover:w-8 group-hover:h-8 transition-all duration-300"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollModel from '@/components/common/ScrollModel.vue'

gsap.registerPlugin(ScrollTrigger)

const expertises = [
  {
    title: 'Mécatronique',
    icon: 'fas fa-microchip',
    description: 'Conception de systèmes automatisés complexes intégrant mécanique, électronique et contrôle logiciel.',
    subItems: ['Automatisme Industriel', 'Robotique Avancée', 'Systèmes Embarqués']
  },
  {
    title: 'Science des Matériaux',
    icon: 'fas fa-atom',
    description: 'Analyse et développement de nouveaux alliages et matériaux composites pour les environnements extrêmes.',
    subItems: ['Caractérisation', 'Tribologie', 'Simulation Thermique']
  },
  {
    title: 'Énergies Renouvelables',
    icon: 'fas fa-solar-panel',
    description: 'Recherche sur le stockage d\'énergie haute densité et les systèmes de conversion mécanique durable.',
    subItems: ['Hydrogène Vert', 'Biomasse Technique', 'Optimisation Solaire']
  }
]

onMounted(() => {
  gsap.from(".expertise-card", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".expertises-grid",
      start: "top 80%"
    }
  })

  // Staggered text reveal for sub-items
  gsap.from(".sub-item", {
    x: -20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.05,
    scrollTrigger: {
      trigger: ".expertises-grid",
      start: "top 60%"
    }
  })

  // Subtle Parallax on icons
  gsap.to(".expertise-icon", {
    yPercent: -30,
    ease: "none",
    scrollTrigger: {
      trigger: ".expertises-grid",
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  })
})
</script>
