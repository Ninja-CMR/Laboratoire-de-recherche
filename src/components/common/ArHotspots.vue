<template>
  <div class="absolute inset-0 pointer-events-none z-20">
    <div 
      v-for="(hotspot, i) in hotspots" 
      :key="i"
      :style="{ left: hotspot.x + '%', top: hotspot.y + '%' }"
      class="absolute group pointer-events-auto"
    >
      <!-- Pulsing Node -->
      <div class="w-3 h-3 bg-accent rounded-full animate-ping opacity-40"></div>
      <div class="absolute inset-0 w-3 h-3 bg-accent rounded-full border border-white/40"></div>

      <!-- Data Streamer (Line + Box) -->
      <div class="absolute left-full top-1/2 -translate-y-1/2 ml-4 flex items-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
          <div class="w-12 h-[1px] bg-accent/40"></div>
          <div class="bg-primary/90 backdrop-blur-md border border-accent/20 p-3 rounded-indust min-w-[150px]">
              <div class="text-accent font-mono text-[7px] mb-1 uppercase tracking-widest">{{ hotspot.tag }}</div>
              <div class="text-white font-title text-[9px] font-bold uppercase mb-1">{{ hotspot.title }}</div>
              <div class="text-white/40 font-mono text-[7px] leading-tight">{{ hotspot.data }}</div>
          </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  hotspots: {
    type: Array,
    default: () => []
  }
})
</script>
