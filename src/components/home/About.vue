<template>
  <section ref="aboutSection" class="py-24 bg-white overflow-hidden relative">
    <div class="max-w-7xl mx-auto px-6 relative">
      <!-- Background Blueprint Tracing -->
      <div class="absolute top-0 right-0 w-full h-full pointer-events-none opacity-20 blueprint-line">
        <svg viewBox="0 0 1000 1000" class="w-full h-full">
          <path d="M 0 100 L 900 100 L 900 900 L 100 900 Z" fill="none" stroke="#E67E22" stroke-width="0.5" />
        </svg>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        <!-- Left: Animated Image Construction -->
        <div class="relative group">
          <div ref="imageContainer" class="relative overflow-hidden aspect-square rounded-indust bg-slate-100">
            <!-- Scanline Effect Over Image -->
            <div class="absolute top-0 left-0 w-full h-0.5 bg-accent z-30 scan-indicator shadow-[0_0_15px_rgba(230,126,34,0.8)]"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800" 
              alt="Engineering Research" 
              class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 about-img"
            />
            
            <div class="absolute inset-0 border-[20px] border-white z-20"></div>
          </div>
          
          <!-- Technical Badges -->
          <div class="absolute -bottom-6 -right-6 bg-primary p-8 text-white rounded-indust shadow-2xl z-30 badge-animate">
            <div class="font-mono text-[10px] text-accent mb-2 uppercase tracking-widest">Est. 2012</div>
            <div class="text-3xl font-title font-bold">12+ Ans</div>
            <div class="text-[9px] uppercase tracking-tighter opacity-60">D'Innovation Continue</div>
          </div>

          <!-- Floating Grid Decoration -->
          <div class="absolute -top-10 -left-10 w-32 h-32 opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" class="w-full h-full text-primary">
              <rect width="100" height="100" fill="none" stroke="currentColor" stroke-width="0.5" />
              <path d="M0 20 H100 M0 40 H100 M0 60 H100 M0 80 H100 M20 0 V100 M40 0 V100 M60 0 V100 M80 0 V100" stroke="currentColor" stroke-width="0.2" />
            </svg>
          </div>
        </div>

        <!-- Right: Content with Parallax text -->
        <div class="space-y-8">
          <div class="reveal-text">
            <span class="text-accent font-mono text-xs tracking-[0.4em] uppercase mb-4 block">Notre Mission Technologique</span>
            <TextScramble 
              text="L'excellence Mécanique Redéfinie à Douala" 
              tag="h2" 
              customClass="text-4xl md:text-5xl text-primary font-title font-bold tracking-tighter uppercase leading-tight"
            />
          </div>

          <p class="text-secondary text-base leading-relaxed max-w-xl reveal-text-stagger">
            Le CRGM est plus qu'un laboratoire ; c'est un écosystème où la théorie mécanique rencontre les défis industriels du 21e siècle. Nous concevons les solutions de demain pour l'industrie camerounaise.
          </p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 reveal-text-stagger">
            <div class="flex items-center space-x-4 group p-4 border border-slate-50 hover:border-accent/20 transition-colors">
              <div class="w-12 h-12 bg-gray-50 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <i class="fas fa-microscope"></i>
              </div>
              <span class="font-title font-bold text-xs uppercase tracking-widest text-primary">R&D Avancée</span>
            </div>
            <div class="flex items-center space-x-4 group p-4 border border-slate-50 hover:border-accent/20 transition-colors">
              <div class="w-12 h-12 bg-gray-50 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <i class="fas fa-drafting-compass"></i>
              </div>
              <span class="font-title font-bold text-xs uppercase tracking-widest text-primary">Design Industriel</span>
            </div>
          </div>

          <div class="pt-6 reveal-text-stagger">
            <router-link to="/research" class="inline-flex items-center text-primary font-bold uppercase tracking-widest text-xs group">
              Découvrir notre philosophie 
              <span class="ml-4 w-12 h-[1px] bg-accent group-hover:w-20 transition-all duration-300"></span>
            </router-link>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextScramble from '@/components/common/TextScramble.vue'

gsap.registerPlugin(ScrollTrigger)

const aboutSection = ref(null)
const imageContainer = ref(null)

onMounted(() => {
  // SVG Tracing Line Animation (The scientific blueprint line)
  const svgPath = document.querySelector('.blueprint-line path');
  if (svgPath) {
    const length = svgPath.getTotalLength();
    gsap.set(svgPath, { strokeDasharray: length, strokeDashoffset: length });
    
    gsap.to(svgPath, {
      strokeDashoffset: 0,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: aboutSection.value,
        start: "top 80%",
        end: "bottom 20%",
        scrub: 1
      }
    });
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: aboutSection.value,
      start: "top 70%",
      end: "bottom 20%",
      toggleActions: "play none none reverse"
    }
  })

  // Laser Scan Reveal Effect
  gsap.fromTo(".about-img", 
    { clipPath: "inset(0 0 100% 0)" },
    { 
      clipPath: "inset(0 0 0% 0)", 
      duration: 1.5, 
      ease: "power4.inOut",
      scrollTrigger: {
        trigger: ".about-img",
        start: "top 80%"
      }
    }
  )

  // Floating scan line indicator
  gsap.to(".scan-indicator", {
    top: "100%",
    duration: 3,
    repeat: -1,
    ease: "none"
  })

  // Content reveal
  tl.from(".reveal-text", {
    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=1")

  tl.from(".reveal-text-stagger", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  }, "-=0.5")

  tl.from(".badge-animate", {
    scale: 0,
    rotate: -10,
    duration: 1,
    ease: "back.out(1.7)"
  }, "-=0.8")
})
</script>

<style scoped>
.scan-line {
  animation: scanning 3s linear infinite;
}

@keyframes scanning {
  0% { transform: translateX(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateX(800px); opacity: 0; }
}
</style>
