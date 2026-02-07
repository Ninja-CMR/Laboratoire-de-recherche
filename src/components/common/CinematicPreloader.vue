<template>
  <transition name="fade">
    <div v-if="loading" class="fixed inset-0 z-[10000] bg-primary flex flex-col items-center justify-center overflow-hidden">
      <!-- Nuclear Core Start Sequence -->
      <div class="relative w-64 h-64 border border-accent/20 rounded-full flex items-center justify-center p-8">
        <div class="absolute inset-0 border-4 border-accent border-t-transparent rounded-full animate-spin-slow opacity-20"></div>
        <div class="absolute inset-4 border border-white/10 rounded-full"></div>
        
        <!-- Core Pulse -->
        <div class="w-full h-full bg-accent/5 rounded-full flex flex-col items-center justify-center relative overflow-hidden">
            <div class="text-white font-mono text-[10px] mb-2 tracking-widest">{{ percentage }}%</div>
            <div class="w-3/4 h-[2px] bg-white/10 relative">
               <div :style="{ width: percentage + '%' }" class="h-full bg-accent transition-all duration-300"></div>
            </div>
            
            <!-- Scanning Text -->
            <div class="mt-8 text-accent font-mono text-[8px] uppercase tracking-widest h-4">
               {{ activeLog }}
            </div>
        </div>
      </div>

      <!-- Backdrop Data Streams -->
      <div class="absolute inset-0 pointer-events-none opacity-5">
         <pre class="text-[6px] text-white overflow-hidden w-full h-full leading-none">
           {{ systemNoise }}
         </pre>
      </div>

      <div class="mt-12 text-center">
        <div class="text-white/40 font-mono text-[10px] tracking-[0.5em] uppercase mb-1">CRGM_BOOT_LOADER</div>
        <div class="text-white font-title font-bold text-lg tracking-tighter uppercase">Initialize Ascension Protocol...</div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const loading = ref(true)
const percentage = ref(0)
const activeLog = ref('WAKING_SYSTEM...')
const systemNoise = ref('')

const logs = [
  'MOUNTING_CORE_V4...',
  'SYNC_SATELLITE_UPLINK...',
  'CALIBRATING_3D_MATRICES...',
  'INJECTING_HOLOGRAPHIC_DATA...',
  'ASCENSION_READY'
]

onMounted(() => {
  // Generate fake noise
  setInterval(() => {
    systemNoise.value = Array.from({length: 100}, () => Math.random().toString(16).slice(2, 6).toUpperCase()).join(' ')
  }, 100)

  // Progress logic
  let interval = setInterval(() => {
    if (percentage.value < 100) {
      percentage.value += Math.floor(Math.random() * 3) + 1
      if (percentage.value > 100) percentage.value = 100
      
      const logIdx = Math.floor(percentage.value / 25)
      activeLog.value = logs[logIdx] || logs[logs.length-1]
    } else {
      clearInterval(interval)
      setTimeout(() => {
        loading.value = false
      }, 1000)
    }
  }, 60)
})
</script>

<style scoped>
.fade-leave-active {
  transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.fade-leave-to {
  opacity: 0;
}
.animate-spin-slow {
  animation: spin 3s linear infinite;
}
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
