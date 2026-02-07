<template>
  <transition name="console">
    <div v-if="isOpen" class="fixed inset-0 z-[200] bg-primary/95 backdrop-blur-xl flex items-start justify-center pt-[15vh]">
      <div class="w-full max-w-3xl bg-secondary-dark/40 border border-accent/20 rounded-Indust p-8 shadow-2xl relative overflow-hidden">
        <!-- Decoration -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-accent opacity-5 blur-3xl rounded-full"></div>
        
        <div class="flex items-center space-x-4 border-b border-white/10 pb-4 mb-6">
           <i class="fas fa-terminal text-accent opacity-60"></i>
           <input 
             ref="inputRef"
             v-model="query" 
             @keyup.enter="handleCommand"
             placeholder="ENTER_COMMAND_OR_SECTOR_ID..." 
             class="bg-transparent border-none outline-none text-white font-mono text-lg w-full placeholder:text-white/20 uppercase tracking-tighter"
           />
           <span class="text-[10px] font-mono text-white/20">[ENTER_TO_EXECUTE]</span>
        </div>

        <div class="space-y-6 max-h-[50vh] overflow-y-auto pr-4 custom-scroll">
           <!-- Results / suggestions -->
           <div v-for="cmd in filteredCommands" :key="cmd.id" 
                class="p-4 border border-white/5 hover:border-accent/40 hover:bg-accent/5 transition-all group cursor-pointer"
                @click="executeCommand(cmd)"
           >
              <div class="flex justify-between items-center mb-1">
                 <div class="text-accent font-mono text-[9px] uppercase tracking-widest">{{ cmd.category }}</div>
                 <div class="text-white/20 font-mono text-[8px]">{{ cmd.id }}</div>
              </div>
              <div class="text-white font-title text-sm group-hover:text-accent transition-colors">{{ cmd.label }}</div>
           </div>
        </div>

        <div class="mt-8 flex justify-between items-center text-white/20 font-mono text-[8px] uppercase tracking-[0.2em]">
           <span>Total_Sectors: {{ commands.length }}</span>
           <span>Escape_to_exit</span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isOpen = ref(false)
const query = ref('')
const inputRef = ref(null)

const commands = [
  { id: 'NAV_CORE', label: 'Initialiser Séquence Accueil', category: 'Navigation', type: 'route', path: '/' },
  { id: 'NAV_RES', label: 'Archive de Recherche Projets', category: 'Navigation', type: 'route', path: '/research' },
  { id: 'NAV_DOC', label: 'Portail des Thèses Doctorales', category: 'Navigation', type: 'route', path: '/doctoral' },
  { id: 'NAV_CONT', label: 'Nœud de Communication Sécurisé', category: 'Navigation', type: 'route', path: '/contact' },
  { id: 'SYS_TWIN', label: 'Interface Jumeau Numérique Douala', category: 'System', type: 'scroll', target: '#city-twin' },
  { id: 'SYS_ECO', label: 'Ecosystème Logiciel (AutoCAD/Abaqus)', category: 'System', type: 'scroll', target: '#software-suite' },
  { id: 'SYS_AUD', label: 'Basculer Ambiance Sonore', category: 'Audio', type: 'action', action: 'toggleAudio' }
]

const filteredCommands = computed(() => {
  if (!query.value) return commands
  return commands.filter(c => 
    c.label.toLowerCase().includes(query.value.toLowerCase()) || 
    c.id.toLowerCase().includes(query.value.toLowerCase())
  )
})

const handleKeyDown = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    isOpen.value = !isOpen.value
    if (isOpen.value) {
        setTimeout(() => inputRef.value?.focus(), 100)
    }
  }
  if (e.key === 'Escape') isOpen.value = false
}

const executeCommand = (cmd) => {
  if (cmd.type === 'route') {
    router.push(cmd.path)
  } else if (cmd.type === 'scroll') {
    // Basic scroll logic
    const el = document.querySelector(cmd.target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  isOpen.value = false
  query.value = ''
}

onMounted(() => window.addEventListener('keydown', handleKeyDown))
onUnmounted(() => window.removeEventListener('keydown', handleKeyDown))
</script>

<style scoped>
.console-enter-active, .console-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.console-enter-from, .console-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.98);
}
.custom-scroll::-webkit-scrollbar { width: 3px; }
.custom-scroll::-webkit-scrollbar-thumb { background: rgba(230, 126, 34, 0.4); }
</style>
