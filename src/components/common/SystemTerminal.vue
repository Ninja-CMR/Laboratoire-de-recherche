<template>
  <div class="fixed bottom-6 left-6 z-[80] font-mono text-[9px] text-white/40 bg-primary-dark/80 backdrop-blur-md p-4 border border-white/5 rounded-indust w-64 pointer-events-none hidden lg:block">
    <div class="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
      <span class="text-accent text-[8px] tracking-widest uppercase">System_State: ONLINE</span>
      <div class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
    </div>
    <div class="space-y-1.5">
       <div v-for="(log, i) in activeLogs" :key="i" class="flex space-x-2">
          <span class="text-white/20">[{{ i + 1042 }}]</span>
          <span :class="log.type === 'error' ? 'text-red-400' : log.type === 'info' ? 'text-blue-300' : 'text-accent'">
             {{ log.msg }}
          </span>
       </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const activeLogs = ref([
  { msg: 'INIT_SYS_COMPLETE', type: 'success' },
  { msg: 'SIM_STEEL_316L: LOADED', type: 'info' },
  { msg: 'LATENCY_CHECK: 12ms', type: 'success' }
])

const messages = [
  { msg: 'TEMPERATURE_STRAY: 24.5C', type: 'info' },
  { msg: 'PRESSURE_VALVE_04: OK', type: 'success' },
  { msg: 'CORE_SYNC: OPTIMAL', type: 'success' },
  { msg: 'ANALYSIS_MAT_ALPHA: RUNNING', type: 'info' },
  { msg: 'WARNING: VIBRATION_PEAK', type: 'error' }
]

onMounted(() => {
  setInterval(() => {
    const next = messages[Math.floor(Math.random() * messages.length)]
    activeLogs.value.shift()
    activeLogs.value.push(next)
  }, 4000)
})
</script>
