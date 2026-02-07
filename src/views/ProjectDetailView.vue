<template>
  <div class="project-detail min-h-screen bg-primary overflow-x-hidden">
    <Navbar />

    <!-- Hero Section with Parallax -->
    <section class="h-[80vh] relative flex items-center justify-center overflow-hidden">
      <div 
        ref="parallaxBg"
        class="absolute inset-0 z-0 scale-110"
        :style="{ 
          backgroundImage: `url(${project?.image || 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1200'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }"
      >
        <div class="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
      </div>

      <div class="relative z-10 text-center px-6">
        <div ref="heroReveal" class="opacity-0 translate-y-20">
          <span class="text-accent font-mono text-sm tracking-[0.5em] uppercase mb-6 block">
            Dossier Technique PRJ-{{ id }}
          </span>
          <h1 class="text-5xl md:text-8xl text-white font-title font-bold uppercase tracking-tighter leading-none mb-8">
            {{ project?.title }}
          </h1>
          <div class="flex justify-center items-center space-x-12 text-white/40 font-mono text-[10px] tracking-widest uppercase">
            <span>Status: {{ project?.status }}</span>
            <span class="h-4 w-[1px] bg-white/20"></span>
            <span>Mise à jour: {{ project?.year }}</span>
          </div>
        </div>
      </div>

      <!-- Corner Construction Lines -->
      <div class="absolute bottom-0 left-0 w-64 h-64 border-l border-b border-accent/30 pointer-events-none mb-10 ml-10"></div>
    </section>

    <!-- Project Storyline -->
    <section class="relative py-32 px-6 max-w-6xl mx-auto">
      <!-- Vertical progress bar -->
      <div class="absolute left-1/2 top-40 bottom-40 w-[1px] bg-white/10 hidden md:block">
        <div ref="progressBar" class="w-full bg-accent origin-top scale-y-0 h-full"></div>
      </div>

      <div class="space-y-48">
        <div 
          v-for="(step, index) in project?.storySteps" 
          :key="index"
          class="story-step relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          :class="{ 'md:flex-row-reverse': index % 2 !== 0 }"
        >
          <!-- Text Content -->
          <div :class="index % 2 !== 0 ? 'md:order-2 md:pl-20' : 'md:pr-20'" class="content-block opacity-0">
            <div class="text-accent font-mono text-[9px] mb-4 tracking-[0.3em]">PHASE_0{{ index + 1 }}</div>
            <h3 class="text-3xl text-white font-title font-bold uppercase mb-6">{{ step.title }}</h3>
            <p class="text-secondary/80 leading-relaxed">{{ step.description }}</p>
          </div>

          <!-- Technical Schematic/Visual -->
          <div :class="index % 2 !== 0 ? 'md:order-1' : ''" class="visual-block scale-90 opacity-0 relative">
            <div v-if="!step.has3D" class="aspect-video bg-white/5 border border-white/10 p-6 relative overflow-hidden group">
              <img :src="step.image" class="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
              <!-- Blueprint Overlay -->
              <div class="absolute inset-0 pointer-events-none">
                <svg viewBox="0 0 100 100" class="w-full h-full text-accent/10 opacity-50">
                   <rect width="100" height="100" fill="none" stroke="currentColor" stroke-width="0.1" />
                   <path d="M0 50 H100 M50 0 V100" stroke="currentColor" stroke-width="0.05" />
                </svg>
              </div>
            </div>
            
            <div v-else class="h-[400px] border border-accent/20">
               <InteractiveModel />
            </div>

            <!-- Technical Tag -->
            <div class="absolute -bottom-4 -right-4 bg-accent p-3 font-mono text-[8px] text-white uppercase tracking-widest">
              {{ step.tag }}
            </div>
          </div>
        </div>
      </div>
    </section>

      <!-- Final Call to Action -->
      <section class="py-24 px-6 max-w-4xl mx-auto">
         <div class="mb-12 text-center">
            <h2 class="text-3xl text-white font-title font-bold uppercase mb-4">Inspection Prototype 3D</h2>
            <p class="text-secondary/60 text-xs">Utilisez les outils ci-dessous pour manipuler le prototype.</p>
         </div>
         <InteractiveModel />
      </section>

      <!-- Final Call to Action -->
      <section class="py-48 text-center bg-white/5 relative">
       <div class="reveal-final opacity-0 translate-y-10 px-6">
          <h2 class="text-4xl text-white font-title font-bold uppercase mb-8">Prêt pour la Prochaine Innovation ?</h2>
          <router-link to="/contact" class="inline-block bg-accent hover:bg-accent-light text-white px-12 py-5 font-bold uppercase tracking-widest text-sm transition-all">
            Lancer un nouveau projet
          </router-link>
       </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import InteractiveModel from '@/components/common/InteractiveModel.vue'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps(['id'])
const parallaxBg = ref(null)
const heroReveal = ref(null)
const progressBar = ref(null)

// Mock Data - In a real app this would come from an API or store
const allProjects = {
  "104": {
    title: "Turbine à Bio-hydrogène",
    year: 2025,
    status: "Phase Prototype",
    image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1200",
    storySteps: [
      {
        title: "Analyse Moléculaire",
        description: "Nous avons commencé par isoler les composés instables produits par les déchets organiques de la zone de Douala pour optimiser la combustion.",
        image: "https://images.unsplash.com/photo-1532187863486-abf23ad0373b?auto=format&fit=crop&q=80",
        tag: "LAB_TEST_V4"
      },
      {
        title: "Conception CAO 4D",
        description: "En utilisant des simulations thermiques avancées, nous avons modélisé une turbine capable de résister à des températures de 1500°C.",
        image: "https://images.unsplash.com/photo-1581094116349-2178226040ac?auto=format&fit=crop&q=80",
        tag: "CAD_RENDER_89"
      },
      {
        title: "Test de Rendement",
        description: "Les premiers essais ont montré une efficacité supérieure de 22% par rapport aux turbines à gaz traditionnelles.",
        image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80",
        tag: "RESULT_OPTIMAL",
        has3D: true
      }
    ]
  },
  "215": {
    title: "Exosquelette de Levage",
    year: 2024,
    status: "Tests de Terrain",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
    storySteps: [
      {
        title: "Étude Bio-mécanique",
        description: "Analyse des contraintes lombaires lors du levage de charges lourdes en entrepôt.",
        image: "https://images.unsplash.com/photo-1581092160512-916f2196027a?auto=format&fit=crop&q=80",
        tag: "BIO_ANALYTICS"
      },
      {
        title: "Impression 3D Titane",
        description: "Fabrication des articulations motorisées pour un ratio poids/puissance optimal.",
        image: "https://images.unsplash.com/photo-1581092324640-52e42b8e3ea1?auto=format&fit=crop&q=80",
        tag: "MFG_TITANIUM"
      }
    ]
  },
  "089": {
    title: "Analyse Thermique Matériaux",
    year: 2025,
    status: "Publication En Cours",
    image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1200",
    storySteps: [
      {
        title: "Prélèvement d'Alliages",
        description: "Collecte d'échantillons d'alliages recyclés dans les usines de la zone de Bonabéri pour analyse de fatigue.",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80",
        tag: "SAMPLING_UNIT"
      },
      {
        title: "Microscopie Électronique",
        description: "Visualisation de la structure cristalline sous contrainte pour comprendre le point de rupture thermique.",
        image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80",
        tag: "NANO_SCAN_01"
      }
    ]
  },
  "405": {
    title: "Robot de Soudure IA",
    year: 2025,
    status: "Développement IA",
    image: "https://images.unsplash.com/photo-1565355694356-06979667793d?auto=format&fit=crop&q=80&w=1200",
    storySteps: [
      {
        title: "Vision par Ordinateur",
        description: "Entraînement de modèles de deep learning pour détecter les micro-fissures durant le procesus de soudage.",
        image: "https://images.unsplash.com/photo-1581091226875-01e4ec8f0293?auto=format&fit=crop&q=80",
        tag: "CV_MODEL_X1"
      },
      {
        title: "Intégration B-Bot",
        description: "Déploiement du firmware sur des bras robotiques industriels haute précision.",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80",
        tag: "ROBOT_INT"
      }
    ]
  },
  "512": {
    title: "Pavage Intelligent",
    year: 2025,
    status: "Expérimentation Urbaine",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
    storySteps: [
      {
        title: "Capteurs Piézoélectriques",
        description: "Installation de modules de compression sous le pavage pour convertir l'énergie mécanique en électricité.",
        image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80",
        tag: "ENERGY_HARVEST"
      },
      {
        title: "Collecte de Données",
        description: "Mise en place d'un dashboard de monitoring en temps réel pour mesurer l'énergie produite à Douala.",
        image: "https://images.unsplash.com/photo-1581092324103-8356247384a8?auto=format&fit=crop&q=80",
        tag: "DATA_HUB_01"
      }
    ]
  }
}

const project = computed(() => allProjects[props.id] || allProjects["104"])

onMounted(() => {
  // Hero reveal
  gsap.to(heroReveal.value, {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: "power4.out"
  })

  // Hero parallax
  gsap.to(parallaxBg.value, {
    y: 200,
    scrollTrigger: {
      trigger: ".project-detail",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  })

  // Central Progress Bar
  gsap.to(progressBar.value, {
    scaleY: 1,
    scrollTrigger: {
      trigger: ".story-step",
      start: "top 80%",
      end: "bottom 20%",
      scrub: true
    }
  })

  // Animate Story Steps
  const storySteps = document.querySelectorAll('.story-step')
  storySteps.forEach((step, i) => {
    const content = step.querySelector('.content-block')
    const visual = step.querySelector('.visual-block')

    gsap.to(content, {
      opacity: 1,
      x: 0,
      duration: 1,
      scrollTrigger: {
         trigger: step,
         start: "top 60%",
      }
    })

    gsap.to(visual, {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      delay: 0.2,
      scrollTrigger: {
         trigger: step,
         start: "top 60%",
      }
    })
  })

  // Final CTA
  gsap.to(".reveal-final", {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".reveal-final",
      start: "top 90%"
    }
  })
})
</script>

<style scoped>
/* Make scrollbar more invisible for storyteller feel */
.project-detail {
  scrollbar-width: thin;
  scrollbar-color: #E67E22 transparent;
}
</style>
