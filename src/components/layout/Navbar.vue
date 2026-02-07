<template>
  <nav 
    :class="[
      'fixed w-full z-50 transition-all duration-500 px-6 py-4 flex justify-between items-center',
      isScrolled ? 'bg-primary/80 backdrop-blur-md shadow-2xl py-3 border-b border-white/5' : 'bg-transparent'
    ]"
  >
    <div class="flex items-center space-x-2">
      <div class="w-10 h-10 bg-accent flex items-center justify-center rounded-indust">
        <i class="fas fa-cog text-white text-xl animate-spin-slow"></i>
      </div>
      <div>
        <span class="text-white font-title font-bold text-xl tracking-tighter">CRGM</span>
        <span class="text-white/80 text-[10px] block leading-none font-mono uppercase tracking-widest">Douala - Cameroun</span>
      </div>
    </div>

    <div class="hidden md:flex space-x-8">
      <router-link to="/" class="nav-link">Accueil</router-link>
      <router-link to="/research" class="nav-link">Recherche</router-link>
      <router-link to="/doctoral" class="nav-link">Doctorat</router-link>
      <router-link to="/contact" class="nav-link">Contact</router-link>
    </div>

    <button class="md:hidden text-white text-2xl">
      <i class="fas fa-bars"></i>
    </button>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.nav-link {
  @apply text-white/80 hover:text-accent font-title font-medium transition-colors duration-200 uppercase text-sm tracking-widest relative pb-1;
}

.nav-link.router-link-active {
  @apply text-accent;
}

.nav-link.router-link-active::after {
  content: '';
  @apply absolute bottom-0 left-0 w-full h-[2px] bg-accent;
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}
</style>
