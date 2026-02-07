<template>
  <section class="relative h-screen w-full flex items-center justify-center overflow-hidden bg-primary">
    <!-- Particles Background -->
    <vue-particles
      id="tsparticles"
      :options="particlesOptions"
    />

    <!-- Overlay content -->
    <div class="relative z-10 text-center px-4">
      <div 
        ref="glitchContainer" 
        class="mb-6 opacity-0 translate-y-10"
      >
        <span class="text-accent font-mono text-sm tracking-[0.4em] uppercase mb-4 block">Laboratoire de Recherche Avancée</span>
        <h1 
          class="text-4xl md:text-7xl text-white font-title font-bold tracking-tighter uppercase leading-none"
        >
          <TextScramble text="L'Ingénierie de Précision," :delay="500" tag="div" />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-white to-secondary/40">Propulsée par la Recherche</span>
        </h1>
      </div>

      <div ref="ctaGroup" class="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 opacity-0 translate-y-10">
        <div class="flex flex-wrap gap-6 justify-center lg:justify-start reveal-hero-4">
          <router-link to="/research" class="bg-accent hover:bg-accent-light text-white px-10 py-4 font-bold uppercase tracking-widest text-xs transition-all transform hover:scale-105 haptic-btn">
            Explorer les Projets
          </router-link>
          <button @click="handleSingularity" class="bg-white/5 backdrop-blur-md border border-white/20 text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all haptic-btn group">
            <i class="fas fa-atom mr-3 group-hover:animate-spin"></i>
            Initialiser Singularité
          </button>
        </div>
      </div>
    </div>

    <!-- Technical Decoration -->
    <div class="absolute bottom-10 left-10 text-[10px] font-mono text-white/20 tracking-widest hidden md:block">
      SYS_READY: 1.0.4 <br/>
      LOC: 4.0583° N, 9.7085° E
    </div>
    
    <div class="absolute bottom-10 right-10 flex space-x-10 items-end hidden md:flex">
      <div class="h-24 w-[1px] bg-white/10 relative">
        <div class="absolute top-0 left-0 w-full bg-accent animate-scan-slow"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, inject } from 'vue'
import gsap from 'gsap'
import TextScramble from '@/components/common/TextScramble.vue'

const triggerSingularity = inject('triggerSingularity')

const handleSingularity = () => {
  triggerSingularity()
}

const glitchContainer = ref(null)
const ctaGroup = ref(null)

const particlesOptions = {
  background: {
    color: {
      value: "transparent"
    }
  },
  fpsLimit: 120,
  interactivity: {
    events: {
      onClick: {
        enable: true,
        mode: "push"
      },
      onHover: {
        enable: true,
        mode: "grab"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 140,
        links: {
          opacity: 0.5
        }
      },
      push: {
        quantity: 4
      }
    }
  },
  particles: {
    color: {
      value: "#E67E22"
    },
    links: {
      color: "#ffffff",
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1
    },
    move: {
      direction: "none",
      enable: true,
      outModes: {
        default: "bounce"
      },
      random: false,
      speed: 1,
      straight: false
    },
    number: {
      density: {
        enable: true,
        area: 1200
      },
      value: 50
    },
    opacity: {
      value: 0.2
    },
    shape: {
      type: "circle"
    },
    size: {
      value: { min: 1, max: 2 }
    }
  },
  detectRetina: false
}

onMounted(() => {
  const tl = gsap.timeline()
  
  tl.to(glitchContainer.value, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power4.out"
  })
  .to(ctaGroup.value, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out"
  }, "-=0.4")

  // Simple glitch effect on title words
  const words = glitchContainer.value.querySelectorAll('h1 span')
  if (words.length) {
    gsap.to(words, {
      duration: 0.1,
      skewX: 20,
      repeat: 5,
      yoyo: true,
      ease: "power2.inOut",
      delay: 2
    })
  }
})
</script>

<style scoped>
.btn-primary {
  @apply bg-accent hover:bg-accent-light text-white font-title font-bold py-4 px-10 rounded-indust transition-all duration-300 uppercase tracking-widest text-sm;
}

.btn-outline {
  @apply border border-white/20 hover:border-accent text-white font-title font-bold py-4 px-10 rounded-indust transition-all duration-300 uppercase tracking-widest text-sm backdrop-blur-sm;
}

@keyframes scan {
  0% { height: 0; opacity: 0; }
  50% { height: 100%; opacity: 1; }
  100% { height: 0; opacity: 0; top: 100%; }
}

.animate-scan-slow {
  animation: scan 4s linear infinite;
}
</style>
