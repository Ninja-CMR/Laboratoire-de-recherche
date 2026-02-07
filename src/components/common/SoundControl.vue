<template>
  <div class="fixed bottom-6 right-6 z-[80] flex items-center space-x-4">
    <div v-if="isPlaying" class="text-accent font-mono text-[8px] animate-pulse">
      AMBIENT_OSCILLATOR: ACTIVE
    </div>
    <button 
      @click="toggleSound" 
      class="w-10 h-10 bg-primary-dark/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/40 hover:text-accent hover:border-accent transition-all rounded-indust haptic-btn"
      title="Toggle Lab Ambience"
    >
      <i :class="isPlaying ? 'fas fa-volume-up' : 'fas fa-volume-mute'"></i>
    </button>

    <!-- Hidden Audio Elements -->
    <audio ref="humLoop" loop src="https://www.soundjay.com/science-fiction/sounds/spaceship-hum-filter-01.mp3"></audio>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isPlaying = ref(false)
const humLoop = ref(null)

const toggleSound = () => {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    humLoop.value.volume = 0.2
    humLoop.value.play().catch(e => {
        console.warn("Autoplay blocked. User must interact first.")
        isPlaying.value = false
    })
  } else {
    humLoop.value.pause()
  }
}
</script>
