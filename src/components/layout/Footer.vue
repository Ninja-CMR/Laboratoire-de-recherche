<template>
  <footer class="bg-primary-dark text-white pt-16 pb-8 border-t border-white/5">
    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
      <!-- About -->
      <div class="col-span-1 md:col-span-2">
        <div class="flex items-center space-x-2 mb-6">
          <div class="w-8 h-8 bg-accent flex items-center justify-center rounded-indust">
            <i class="fas fa-cog text-white text-sm"></i>
          </div>
          <span class="text-white font-title font-bold text-xl uppercase tracking-tighter">CRGM</span>
        </div>
        <p class="text-secondary text-sm leading-relaxed max-w-md">
          Centre de Recherche en Génie Mécanique de Douala. 
          L'excellence au service de l'innovation industrielle 
          et du développement technologique au Cameroun.
        </p>
      </div>

      <!-- Links -->
      <div>
        <h3 class="text-accent font-title uppercase text-xs tracking-[0.2em] mb-6">Liens Rapides</h3>
        <ul class="space-y-3 font-title text-sm">
          <li><router-link to="/" class="hover:text-accent transition-colors">Accueil</router-link></li>
          <li><router-link to="/research" class="hover:text-accent transition-colors">Recherche & Projets</router-link></li>
          <li><router-link to="/contact" class="hover:text-accent transition-colors">Contact & Recrutement</router-link></li>
          <li><a href="#" class="hover:text-accent transition-colors">Publications</a></li>
        </ul>
      </div>

      <!-- Contact -->
      <div>
        <h3 class="text-accent font-title uppercase text-xs tracking-[0.2em] mb-6">Nous trouver</h3>
        <div class="space-y-4 text-sm text-secondary">
          <p class="flex items-start space-x-3">
            <i class="fas fa-map-marker-alt mt-1 text-accent"></i>
            <span>Zone Industrielle de Bonabéri,<br/>Douala, Cameroun</span>
          </p>
          <p class="flex items-center space-x-3">
            <i class="fas fa-phone-alt text-accent"></i>
            <span>+237 6XX XXX XXX</span>
          </p>
          <p class="flex items-center space-x-3">
            <i class="fas fa-envelope text-accent"></i>
            <span>contact@crgm-douala.cm</span>
          </p>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-secondary/50 uppercase tracking-widest font-mono">
      <p>&copy; 2026 CRGM DOUALA - TOUS DROITS RÉSERVÉS</p>
      <p class="mt-4 md:mt-0">Ingénierie Camerounaise de Haute Précision</p>
      <div class="flex space-x-4 mt-4 md:mt-0">
        <a href="#" class="hover:text-accent"><i class="fab fa-linkedin-in text-lg"></i></a>
        <a href="#" class="hover:text-accent"><i class="fab fa-twitter text-lg"></i></a>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>
