<template>
  <div class="fixed bottom-8 left-8 z-[150] flex flex-col items-start">
    <!-- Chat Window -->
    <transition name="chat-slide">
      <div v-if="isOpen" class="mb-4 w-80 bg-primary/95 backdrop-blur-xl border border-accent/20 rounded-Indust overflow-hidden shadow-2xl">
        <!-- Header -->
        <div class="p-4 border-b border-white/10 flex justify-between items-center bg-accent/10">
          <div class="flex items-center space-x-3">
            <div class="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span class="text-accent font-mono text-[9px] uppercase tracking-widest">CONCIERGE_AI_v2</span>
          </div>
          <button @click="isOpen = false" class="text-white/40 hover:text-white transition-colors">
            <i class="fas fa-times text-xs"></i>
          </button>
        </div>

        <!-- Messages Area -->
        <div class="h-64 overflow-y-auto p-4 space-y-4 custom-scroll" ref="messageArea">
          <div v-for="(msg, i) in messages" :key="i" :class="msg.role === 'ai' ? 'text-left' : 'text-right'">
            <div :class="[
              'inline-block px-3 py-2 text-[10px] leading-relaxed',
              msg.role === 'ai' ? 'bg-white/5 text-white/80 border-l-2 border-accent' : 'bg-accent/20 text-accent border-r-2 border-accent ml-8'
            ]">
              {{ msg.text }}
            </div>
          </div>
          <!-- Typing Indicator -->
          <div v-if="isTyping" class="text-accent font-mono text-[8px] animate-pulse">SYSTEM_PROCESSING_INPUT...</div>
        </div>

        <!-- Preset Questions -->
        <div class="p-4 border-t border-white/5 space-y-2 bg-black/20">
          <div v-if="messages.length === 1" class="text-[7px] text-white/20 uppercase mb-2 font-mono">Suggested_Queries:</div>
          <div v-if="messages.length === 1" class="flex flex-wrap gap-2">
            <button 
              v-for="q in presets" 
              :key="q.id"
              @click="askPreset(q)"
              class="text-[8px] px-2 py-1 border border-white/10 hover:border-accent/40 text-white/40 hover:text-accent transition-all uppercase font-mono"
            >
              {{ q.label }}
            </button>
          </div>
          
          <div class="flex items-center space-x-2 mt-2">
            <input 
              v-model="inputQuery" 
              @keyup.enter="sendMessage"
              placeholder="ENTER_DATA_QUERY..." 
              class="w-full bg-transparent border-none outline-none text-white font-mono text-[10px] placeholder:text-white/10 p-1"
            />
            <i @click="sendMessage" class="fas fa-paper-plane text-accent/40 cursor-pointer hover:text-accent"></i>
          </div>
        </div>
      </div>
    </transition>

    <!-- Toggle Button -->
    <button 
      @click="isOpen = !isOpen"
      class="w-14 h-14 bg-primary border border-accent/40 rounded-full flex items-center justify-center text-accent shadow-2xl hover:scale-110 transition-transform haptic-btn relative"
    >
      <i :class="isOpen ? 'fas fa-chevron-down' : 'fas fa-comment-alt'"></i>
      <!-- Pulse notifications if closed -->
      <span v-if="!isOpen" class="absolute -top-1 -right-1 w-4 h-4 bg-accent text-white text-[8px] flex items-center justify-center rounded-full animate-bounce">1</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

const isOpen = ref(false)
const inputQuery = ref('')
const isTyping = ref(false)
const messageArea = ref(null)

const messages = ref([
  { role: 'ai', text: 'IDENTIFICATION RECONNUE. Bienvenue dans le terminal d’assistance du CRGM. Comment puis-je optimiser votre navigation ?' }
])

const presets = [
  { id: 'collaboration', label: 'Projets de Collaboration', response: 'Le CRGM propose des partenariats industriels avancés (Audit, R&D, Simulation). Consultez la section RECHERCHE ou contactez un terminal sécurisé.' },
  { id: 'phd', label: 'Inscriptions Doctorat', response: 'Les candidatures s’ouvrent bi-annuellement. Les thèses actuelles sont consultables dans l’onglet DOCTORAT. Préparez votre UIN_REF.' },
  { id: 'tech', label: 'Spécifications Site', response: 'Ce portail utilise le moteur VUE_3 optimisé par GSAP pour les trajectoires de particules et THREE_JS pour les jumeaux numériques 3D.' }
]

const scrollBottom = async () => {
  await nextTick()
  if (messageArea.value) {
    messageArea.value.scrollTop = messageArea.value.scrollHeight
  }
}

const askPreset = (q) => {
  messages.value.push({ role: 'user', text: q.label })
  isTyping.value = true
  scrollBottom()
  
  setTimeout(() => {
    isTyping.value = false
    messages.value.push({ role: 'ai', text: q.response })
    scrollBottom()
  }, 1000)
}

const sendMessage = () => {
  if (!inputQuery.value.trim()) return
  
  const text = inputQuery.value
  messages.value.push({ role: 'user', text })
  inputQuery.value = ''
  isTyping.value = true
  scrollBottom()
  
  setTimeout(() => {
    isTyping.value = false
    messages.value.push({ role: 'ai', text: `REQUÊTE_NON_DOCUMENTÉE: "${text}". Veuillez utiliser les IDs de secteur ou contacter un superviseur humain via le formulaire.` })
    scrollBottom()
  }, 1500)
}
</script>

<style scoped>
.chat-slide-enter-active, .chat-slide-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.chat-slide-enter-from, .chat-slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
.custom-scroll::-webkit-scrollbar { width: 3px; }
.custom-scroll::-webkit-scrollbar-thumb { background: rgba(230, 126, 34, 0.3); }
</style>
