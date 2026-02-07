<template>
  <div id="app">
    <CinematicPreloader />
    <SingularityVortex :isActive="isSingularityActivating" />
    <CommandConsole />
    <SystemChatbot />
    <CustomCursor />
    <AiSentinel />
    <SystemTerminal />
    <SoundControl />
    <DataStream />

    <!-- Holographic Overlay Effects -->
    <div class="hologram-overlay animate-flicker"></div>
    <div class="noise-overlay"></div>
    
    <!-- Shutter Transition Overlay -->
    <div ref="shutterTop" class="shutter shutter-top"></div>
    <div ref="shutterBottom" class="shutter shutter-bottom"></div>

    <router-view v-slot="{ Component, route }">
      <transition 
        @before-enter="onBeforeEnter" 
        @enter="onEnter" 
        @leave="onLeave" 
        :css="false"
      >
        <component :is="Component" :key="route.fullPath" />
      </transition>
    </router-view>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'
import { useRouter } from 'vue-router'
import gsap from 'gsap'
import CinematicPreloader from './components/common/CinematicPreloader.vue'
import SingularityVortex from './components/common/SingularityVortex.vue'
import CommandConsole from './components/common/CommandConsole.vue'
import SystemChatbot from './components/common/SystemChatbot.vue'

const router = useRouter()
const isSingularityActivating = ref(false)

const triggerSingularity = () => {
  isSingularityActivating.value = true
  setTimeout(() => {
    router.push('/singularity')
    setTimeout(() => {
      isSingularityActivating.value = false
    }, 1200)
  }, 1800)
}

provide('triggerSingularity', triggerSingularity)
import CustomCursor from './components/common/CustomCursor.vue'
import AiSentinel from './components/common/AiSentinel.vue'
import SystemTerminal from './components/common/SystemTerminal.vue'
import SoundControl from './components/common/SoundControl.vue'
import DataStream from './components/common/DataStream.vue'

const shutterTop = ref(null)
const shutterBottom = ref(null)

const onBeforeEnter = (el) => {
  gsap.set(el, { opacity: 0 })
}

const onEnter = (el, done) => {
  const tl = gsap.timeline({ onComplete: done })
  
  tl.to([shutterTop.value, shutterBottom.value], {
    scaleY: 0,
    duration: 0.4, // Reduced from 0.6
    ease: "expo.out",
    stagger: 0.05
  })
  .to(el, {
    opacity: 1,
    duration: 0.2, // Reduced from 0.4
    force3D: true
  }, "-=0.2")
}

const onLeave = (el, done) => {
  const tl = gsap.timeline({ onComplete: done })
  
  tl.to([shutterTop.value, shutterBottom.value], {
    scaleY: 1,
    duration: 0.4, // Reduced from 0.6
    ease: "expo.in",
    stagger: 0.05
  })
  .to(el, {
    opacity: 0,
    duration: 0.2, // Reduced from 0.3
    force3D: true
  }, "-=0.3")
}
</script>

<style>
.shutter {
  position: fixed;
  left: 0;
  width: 100%;
  height: 50%;
  background: linear-gradient(135deg, #1a252f 0%, #2c3e50 100%);
  background-image: 
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 20px 20px;
  z-index: 9999;
  pointer-events: none;
  transform: scaleY(0);
}

.shutter-top {
  top: 0;
  transform-origin: top;
  border-bottom: 2px solid #E67E22;
}

.shutter-bottom {
  bottom: 0;
  transform-origin: bottom;
  border-top: 2px solid #E67E22;
}

/* Futuristic Hologram Effects */
.hologram-overlay {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    rgba(18, 16, 16, 0) 50%, 
    rgba(0, 0, 0, 0.1) 50%
  ), linear-gradient(
    90deg, 
    rgba(255, 0, 0, 0.02), 
    rgba(0, 255, 0, 0.01), 
    rgba(0, 0, 255, 0.02)
  );
  background-size: 100% 4px, 3px 100%;
  pointer-events: none;
  z-index: 1000;
  opacity: 0.3;
}

.noise-overlay {
  position: fixed;
  inset: 0;
  background-image: url("https://grainy-gradients.vercel.app/noise.svg");
  opacity: 0.05;
  pointer-events: none;
  z-index: 1001;
  filter: contrast(150%) brightness(100%);
}

@keyframes flicker {
  0% { opacity: 0.27861; }
  5% { opacity: 0.34769; }
  10% { opacity: 0.23604; }
  /* ... more frames ... */
  100% { opacity: 0.25; }
}

#app {
  @apply relative min-h-screen overflow-x-hidden;
}
</style>
