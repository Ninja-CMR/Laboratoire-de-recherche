<template>
  <section ref="historySection" class="py-24 bg-primary-dark relative overflow-hidden">
    <div class="max-w-4xl mx-auto px-6 relative">
      <header class="text-center mb-20">
        <span class="text-accent font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">Chronologie de l'Innovation</span>
        <h2 class="text-3xl md:text-5xl text-white font-title font-bold uppercase tracking-tighter">Notre <span class="text-accent">Trajectoire</span></h2>
      </header>

      <!-- Vertical Timeline line -->
      <div class="absolute left-6 md:left-1/2 top-48 bottom-24 w-[1px] bg-white/10 -translate-x-1/2">
        <div ref="lineProgress" class="w-full bg-accent origin-top scale-y-0 h-full"></div>
      </div>

      <div class="space-y-24 relative">
        <div 
          v-for="(item, index) in timeline" 
          :key="index"
          class="timeline-item relative flex flex-col md:flex-row items-center md:justify-between"
        >
          <!-- Date Bubble -->
          <div class="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-primary-dark bg-accent z-10 timeline-dot"></div>

          <!-- Content Right -->
          <div 
            class="ml-16 md:ml-0 md:w-[45%] p-8 bg-white/5 border border-white/10 rounded-indust opacity-0 translate-y-10 timeline-content"
            :class="index % 2 === 0 ? 'md:order-1' : 'md:order-2'"
          >
            <div class="text-accent font-mono text-xl mb-4">{{ item.year }}</div>
            <h4 class="text-white font-bold uppercase tracking-tight mb-2">{{ item.title }}</h4>
            <p class="text-secondary/60 text-sm leading-relaxed">{{ item.description }}</p>
          </div>

          <!-- Spacer/Visual Left -->
          <div class="hidden md:block md:w-[45%]" :class="index % 2 === 0 ? 'md:order-2' : 'md:order-1'"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const historySection = ref(null)
const lineProgress = ref(null)

const timeline = [
  { year: '2012', title: 'Fondation du Centre', description: 'Ouverture du premier laboratoire de mécanique des fluides à Bonabéri.' },
  { year: '2016', title: 'Premier Brevet', description: 'Dépôt du système de filtration industrielle haute pression.' },
  { year: '2020', title: 'Pôle Robotique', description: 'Investissement massif dans l\'intelligence artificielle pour la soudure complexe.' },
  { year: '2025', title: 'Expansion Hydrogène', description: 'Lancement du programme de turbine à bio-hydrogène 100% locale.' }
]

onMounted(() => {
  // Line growth
  gsap.to(lineProgress.value, {
    scaleY: 1,
    scrollTrigger: {
      trigger: historySection.value,
      start: "top center",
      end: "bottom center",
      scrub: true
    }
  })

  // Items reveal
  document.querySelectorAll('.timeline-item').forEach((item) => {
    const content = item.querySelector('.timeline-content')
    const dot = item.querySelector('.timeline-dot')

    gsap.to(content, {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: item,
        start: "top 80%"
      }
    })

    gsap.from(dot, {
      scale: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: item,
        start: "top 80%"
      }
    })
  })
})
</script>
