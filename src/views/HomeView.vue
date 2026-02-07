<template>
  <div class="home-view">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Stats />
      <Expertises />
      <ToolsShowcase id="software-suite" />
      <DoualaCity3D id="city-twin" />
      <Team />
      <History />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import Hero from '@/components/home/Hero.vue'
import About from '@/components/home/About.vue'
import Stats from '@/components/home/Stats.vue'
import Expertises from '@/components/home/Expertises.vue'
import ToolsShowcase from '@/components/home/ToolsShowcase.vue'
import DoualaCity3D from '@/components/home/DoualaCity3D.vue'
import Team from '@/components/home/Team.vue'
import History from '@/components/home/History.vue'
</script>
