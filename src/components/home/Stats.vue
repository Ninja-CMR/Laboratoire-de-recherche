<template>
  <section ref="statsSection" class="bg-white py-20 border-b border-slate-100">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 stats-grid">
      <div v-for="(stat, index) in stats" :key="index" class="text-center group">
        <div class="text-4xl md:text-5xl font-title font-bold text-primary mb-2 flex justify-center items-center">
          <span class="stat-counter" :data-target="stat.value">0</span>
          <span v-if="stat.suffix" class="text-accent ml-1">{{ stat.suffix }}</span>
        </div>
        <div class="text-[10px] font-mono text-secondary uppercase tracking-[0.3em] font-bold stat-label">
          {{ stat.label }}
        </div>
        <div class="h-[2px] w-0 bg-accent mx-auto mt-4 group-hover:w-12 transition-all duration-500"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const statsSection = ref(null)

const stats = [
  { value: 50, suffix: '+', label: 'Projets Réalisés' },
  { value: 12, suffix: '', label: 'Brevets Déposés' },
  { value: 20, suffix: '', label: 'Chercheurs Experts' },
  { value: 5, suffix: '', label: 'Laboratoires Spécialisés' }
]

onMounted(() => {
  // Stats counters
  const counters = statsSection.value.querySelectorAll('.stat-counter')
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target)
    gsap.to(counter, {
      innerText: target,
      duration: 2,
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: statsSection.value.querySelector(".stats-grid"),
        start: "top 80%"
      },
      onUpdate: function() {
        counter.innerText = Math.ceil(this.targets()[0].innerText);
      }
    })
  })

  // Random glitch on labels
  setInterval(() => {
    const labels = statsSection.value.querySelectorAll('.stat-label')
    const randomLabel = labels[Math.floor(Math.random() * labels.length)]
    if (randomLabel) {
      gsap.to(randomLabel, {
        skewX: 15,
        opacity: 0.5,
        duration: 0.1,
        repeat: 3,
        yoyo: true,
        onComplete: () => gsap.set(randomLabel, { skewX: 0, opacity: 1 })
      })
    }
  }, 5000)
})
</script>
