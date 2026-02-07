<template>
  <section ref="teamSection" class="py-24 bg-primary relative overflow-hidden">
    <!-- Grid Decoration Background -->
    <div class="absolute inset-0 opacity-[0.03] pointer-events-none">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <header class="mb-20">
        <span class="text-accent font-mono text-xs tracking-[0.4em] uppercase mb-4 block">Capital Humain & Expertise</span>
        <h2 class="text-4xl md:text-5xl text-white font-title font-bold tracking-tighter uppercase">
          L'Élite de la <span class="text-accent">Recherche</span>
        </h2>
        <div class="h-1 w-24 bg-accent mt-6"></div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div 
          v-for="(member, index) in team" 
          :key="index"
          class="team-card group relative aspect-[3/4] bg-white/5 border border-white/10 overflow-hidden rounded-indust transition-all duration-500 hover:border-accent/40"
        >
            <!-- Member Image -->
            <img 
              :src="member.image" 
              :alt="member.name" 
              class="w-full h-full object-cover transition-all duration-700 opacity-80 group-hover:opacity-100 group-hover:scale-110"
            />

            <!-- Hover Data Overlay (Laboratory Style) -->
            <div class="absolute inset-0 bg-primary/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 p-8 flex flex-col justify-end border-t-2 border-accent transform translate-y-2 group-hover:translate-y-0 text-white">
              <div class="relative z-10">
                <div class="text-[10px] font-mono text-accent mb-2 tracking-[0.2em] uppercase font-bold">Expertise</div>
                <h3 class="text-xl font-title font-bold text-white uppercase mb-4 tracking-tight leading-tight">{{ member.name }}</h3>
                
                <div class="space-y-2 mb-8">
                  <div v-for="skill in member.skills" :key="skill" class="flex items-center space-x-3">
                    <div class="w-1.5 h-1.5 bg-accent rounded-full shrink-0"></div>
                    <span class="text-[10px] text-white/80 font-mono uppercase tracking-widest">{{ skill }}</span>
                  </div>
                </div>

                <!-- Social links -->
                <div class="flex space-x-4 pt-4 border-t border-white/10">
                  <a href="#" class="text-white/40 hover:text-accent transition-colors"><i class="fab fa-linkedin-in text-base"></i></a>
                  <a href="#" class="text-white/40 hover:text-accent transition-colors"><i class="fab fa-researchgate text-base"></i></a>
                </div>
              </div>

              <!-- Corner Coordinates -->
              <div class="absolute top-4 right-4 text-[8px] font-mono text-accent/60 text-right leading-tight">
                SEC_LEVEL: 04<br/>NODE_ID: {{ 500 + index }}
              </div>
            </div>

            <!-- Permanent Info Bar (hidden on hover) -->
            <div class="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent group-hover:opacity-0 transition-opacity duration-300">
              <h3 class="text-white font-title font-bold uppercase tracking-tight text-sm">{{ member.name }}</h3>
              <p class="text-accent text-[9px] font-mono uppercase tracking-widest mt-1 font-bold">{{ member.role }}</p>
            </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const teamSection = ref(null)

const team = [
  {
    name: "Dr. Samuel Eto'o D.",
    role: "Direction Scientifique",
    image: "https://images.unsplash.com/photo-1507019591230-c1e277ad1b1a?auto=format&fit=crop&q=80&w=600",
    skills: ["Thermodynamique", "Gestion R&D", "Fluides"]
  },
  {
    name: "Ing. Marie Loe",
    role: "Labo Mécatronique",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600",
    skills: ["Robotique", "IA Embarquée", "Vision"]
  },
  {
    name: "Dr. Jean-Paul Mbarga",
    role: "Expert Matériaux",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
    skills: ["Alliages", "Calcul EF", "Nanoscience"]
  },
  {
    name: "Ing. Sophie Ntep",
    role: "Expert Énergies",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
    skills: ["Hydrogène", "PV Avancé", "Stockage"]
  }
]

onMounted(async () => {
  await nextTick()
  
  gsap.from(".team-card", {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
    scrollTrigger: {
      trigger: teamSection.value,
      start: "top 80%",
      once: true
    }
  })

  // Refresh ScrollTrigger after elements are rendered
  ScrollTrigger.refresh()
})
</script>
