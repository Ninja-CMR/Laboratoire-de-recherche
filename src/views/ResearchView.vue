<template>
  <div class="research-view bg-primary overflow-hidden min-h-screen">
    <Navbar />
    
    <!-- Horizontal Scroll Showcase Wrapper -->
    <div ref="container" class="relative">
      <!-- Fixed Progress Header -->
      <div class="fixed top-24 left-6 z-40">
        <span class="text-accent font-mono text-[10px] tracking-[0.4em] uppercase block mb-2">Showcase_Viewer</span>
        <h1 class="text-4xl md:text-5xl text-white font-title font-bold tracking-tighter uppercase">
          Archive <span class="text-accent">Projets</span>
        </h1>
        <div class="mt-6 flex items-center space-x-4">
           <div class="h-1 w-20 bg-accent/20">
              <div ref="progressBar" class="h-full bg-accent w-0"></div>
           </div>
           <span class="text-[10px] font-mono text-white/40 uppercase">PRJ_INDEX: 2025</span>
        </div>
      </div>

      <!-- Horizontal Slides -->
      <div ref="slider" class="flex h-screen w-[600vw] items-center px-40">
        <div 
          v-for="(project, index) in projects" 
          :key="project.id"
          class="project-slide group relative w-screen h-full flex flex-col justify-center px-20 shrink-0"
        >
          <!-- Parallax Ghost Metadata -->
          <div class="absolute top-1/4 right-20 text-white/5 font-mono text-[150px] leading-none pointer-events-none select-none ghost-metadata">
            {{ project.id }}
          </div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <!-- Visual Content -->
            <div class="relative perspective-container">
              <div class="aspect-video bg-white/5 border border-white/10 p-4 rounded-indust overflow-hidden card-perspective shadow-2xl">
                 <img :src="getImage(index)" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
                 <!-- Data HUD Overlay -->
                 <div class="absolute bottom-10 left-10 p-6 bg-primary/90 border border-accent/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div class="text-accent font-mono text-[8px] mb-2 uppercase">Status: ACTIVE_STDEV</div>
                    <div class="flex space-x-1">
                       <div v-for="i in 5" :key="i" class="w-1 h-3 bg-accent/40" :class="{'animate-pulse': i < 3}"></div>
                    </div>
                 </div>
              </div>
              <!-- Floating label -->
              <div class="absolute -top-6 -right-6 bg-accent p-4 font-mono text-[10px] text-white rotate-12 shadow-xl label-float">
                REF_{{ project.year }}
              </div>
            </div>

            <!-- Content info -->
            <div class="space-y-8 slide-content">
              <header>
                <div class="text-accent font-mono text-xs mb-4 uppercase tracking-[0.3em]">Module: {{ project.category }}</div>
                <TextScramble 
                   :text="project.title" 
                   tag="h2" 
                   customClass="text-3xl md:text-5xl text-white font-title font-bold uppercase leading-tight"
                />
              </header>
              <p class="text-secondary/60 text-lg leading-relaxed max-w-lg">
                {{ project.description }}
              </p>
              
              <div class="pt-10 flex space-x-6">
                <router-link :to="{ name: 'project-detail', params: { id: project.id } }" class="bg-accent hover:bg-accent-light text-white px-10 py-4 font-bold uppercase tracking-widest text-xs flex items-center haptic-btn">
                  Détails Techniques
                  <i class="fas fa-microchip ml-4"></i>
                </router-link>
              </div>
            </div>
          </div>

          <!-- Bottom Status Line -->
          <div class="absolute bottom-24 left-20 right-20 h-[1px] bg-white/5">
             <div class="absolute left-0 -top-1 font-mono text-[8px] text-white/20 uppercase tracking-widest">
                Data_Transfer: {{ index + 1 }} / {{ projects.length }}
             </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Footer only at the end or fixed overlay logic? Let's just fix it for now -->
    <!-- <Footer /> -->
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/layout/Navbar.vue'
import TextScramble from '@/components/common/TextScramble.vue'

gsap.registerPlugin(ScrollTrigger)

const container = ref(null)
const slider = ref(null)
const progressBar = ref(null)

const projects = [
  {
    id: "H2-PRJ-X",
    year: 2025,
    title: 'Turbine à Bio-hydrogène',
    category: 'Énergie Propre',
    description: 'Conception d\'une micro-turbine haute performance pour la valorisation énergétique des déchets organiques locaux. Un saut technologique pour l\'autonomie industrielle.'
  },
  {
    id: "EXO-LIFT-V2",
    year: 2024,
    title: 'Exosquelette de Levage',
    category: 'Robotique/IA',
    description: 'Dispositif mécatronique d\'assistance à l\'effort pour les techniciens de maintenance. Intègre une IA embarquée pour l\'anticipation gestuelle.'
  },
  {
    id: "MAT-ALPHA-9",
    year: 2025,
    title: 'Analyse Thermique Avancée',
    category: 'Matériaux',
    description: 'Étude du comportement des alliages d\'aluminium recyclés sous contraintes thermiques extrêmes. Analyse atomique et caractérisation mécanique.'
  },
  {
    id: "ST-NAV-SEA",
    year: 2024,
    title: 'Station Météo Autonome',
    category: 'Intelligence Environnementale',
    description: 'Capteurs de précision pour le monitoring climatique en milieu marin. Transmission Satellite et autonomie énergétique totale.'
  },
  {
    id: "WELD-BOT-IQ",
    year: 2025,
    title: 'Robot de Soudure IA',
    category: 'Industrie 4.0',
    description: 'Bras robotisé intelligent capable d\'ajuster ses paramètres de soudure en temps réel via vision par ordinateur et Deep Learning.'
  },
  {
    id: "PIEZO-STEP-42",
    year: 2025,
    title: 'Pavage Intelligent',
    category: 'Récupération Énergie',
    description: 'Système urbain de récupération d\'énergie piézoélectrique via le passage des piétons. Alimentation des systèmes d\'éclairage public.'
  }
]

const getImage = (index) => {
  const images = [
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1574635391451-e282fb32eb04?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&q=80"
  ]
  return images[index % images.length]
}

let ctx

onMounted(() => {
  ctx = gsap.context(() => {
    const totalWidth = slider.value.scrollWidth - window.innerWidth

    gsap.to(slider.value, {
      x: -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: container.value,
        pin: true,
        scrub: 1,
        end: `+=${totalWidth}`,
        onUpdate: (self) => {
          gsap.to(progressBar.value, { width: `${self.progress * 100}%`, duration: 0.1 })
        }
      }
    })

    // Parallax effects on specific slide elements
    document.querySelectorAll('.project-slide').forEach(slide => {
      const ghost = slide.querySelector('.ghost-metadata')
      const content = slide.querySelector('.slide-content')
      const card = slide.querySelector('.card-perspective')

      gsap.to(ghost, {
        x: -100,
        scrollTrigger: {
          trigger: slide,
          containerAnimation: gsap.getById('sliderTween'), // Note: containerAnimation is tricky with pin. 
          // Instead we use Scrub locally relative to slide viewport
          start: "left right",
          end: "right left",
          scrub: true
        }
      })
      
      // Perspective tilt on scroll (simulated)
      gsap.fromTo(card,
        { rotateY: 20, rotateX: 10, scale: 0.8, opacity: 0 },
        { 
          rotateY: 0, rotateX: 0, scale: 1, opacity: 1,
          scrollTrigger: {
            trigger: slide,
            start: "left center+=100",
            end: "center center",
            scrub: 1,
            horizontal: true // This is usually for native horizontal scroll, but we are mapping vertical to horizontal.
          }
        }
      )
    })
  }, container.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<style scoped>
.perspective-container {
  perspective: 2000px;
}
.card-perspective {
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
}
.label-float {
  animation: float 4s ease-in-out infinite;
}
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(12deg); }
  50% { transform: translateY(-15px) rotate(10deg); }
}
</style>
