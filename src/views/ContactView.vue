<template>
  <div class="contact-view bg-white min-h-screen">
    <Navbar />
    
    <main class="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        <!-- Left: Contact Info & Branding -->
        <div>
          <header class="mb-12 relative">
            <span class="text-accent font-mono text-xs tracking-[0.4em] uppercase mb-4 block">Secure_Communication_Node</span>
            <TextScramble 
              text="Contact & Recrutement" 
              tag="h1" 
              customClass="text-4xl md:text-5xl text-primary font-title font-bold tracking-tighter uppercase"
            />
            <div class="h-1 w-24 bg-accent mt-6"></div>
            <!-- Ghost background ref -->
            <div class="absolute -top-10 -left-10 text-[100px] font-mono text-primary/[0.03] select-none pointer-events-none">COMM_01</div>
          </header>

          <p class="text-secondary text-sm leading-relaxed mb-12 max-w-md">
            Transmission de données sécurisée. Nos terminaux sont actifs 24/7 pour toute demande d'expertise ou de collaboration technique.
          </p>

          <div class="space-y-8 relative">
            <div class="flex items-start space-x-6 p-6 border border-slate-100 bg-gray-50/50 relative overflow-hidden group">
              <!-- Radar Pulse Effect -->
              <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-accent/10 rounded-full scale-0 group-hover:animate-ping pointer-events-none"></div>
              
              <div class="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0 z-10">
                <i class="fas fa-satellite-dish"></i>
              </div>
              <div class="z-10">
                <h4 class="font-bold text-primary uppercase text-xs tracking-widest mb-1">Point d'Ancrage Geographique</h4>
                <p class="text-secondary text-sm">Zone Industrielle de Bonabéri, Douala<br/>Secteur Nord - Parcelle 42A</p>
                <div class="font-mono text-[10px] text-accent mt-2 overflow-hidden h-4">
                   <div ref="gpsTicker" class="flex flex-col">
                      <span>ST_POS: 4.0511, 9.7679</span>
                      <span>ALT_OFFSET: +14.2m</span>
                      <span>REF_SYS: WGS-84-DLA</span>
                   </div>
                </div>
              </div>
            </div>

            <!-- Additional Contact Card -->
            <div class="flex items-start space-x-6 p-6 border border-slate-100 bg-gray-50/50">
              <div class="w-12 h-12 bg-primary flex items-center justify-center text-white shrink-0">
                <i class="fas fa-terminal"></i>
              </div>
              <div>
                <h4 class="font-bold text-primary uppercase text-xs tracking-widest mb-1">Direct Link (Encrypted)</h4>
                <p class="text-secondary text-sm">Vocal: +237 6XX XXX XXX<br/>IP_SEC: 192.168.1.104</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Animated Form -->
        <div class="relative">
          <!-- Holographic Form Container -->
          <div class="bg-primary p-12 rounded-indust relative overflow-hidden border border-white/5">
            <!-- Background Hologram Grid -->
            <div class="absolute inset-0 opacity-[0.03] pointer-events-none data-grid"></div>
            
            <!-- Corner HUD Brackets -->
            <div class="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-accent opacity-40"></div>
            <div class="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-accent opacity-40"></div>
            <div class="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-accent opacity-40"></div>
            <div class="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-accent opacity-40"></div>

            <div class="absolute top-0 left-0 w-full h-1 bg-accent/20 animate-scan"></div>
            
            <Form @submit="onSubmit" :validation-schema="schema" v-slot="{ errors, isSubmitting }">
              <div class="space-y-6">
                <!-- Name -->
                <div>
                  <label class="form-label">Identité / Entreprise</label>
                  <Field name="name" type="text" class="form-input" placeholder="Ex: Jean Dupont / Tech-Indus" />
                  <span class="error-msg">{{ errors.name }}</span>
                </div>

                <!-- Email -->
                <div>
                  <label class="form-label">Canal de Communication (Email)</label>
                  <Field name="email" type="email" class="form-input" placeholder="email@exemple.com" />
                  <span class="error-msg">{{ errors.email }}</span>
                </div>

                <!-- Subject -->
                <div>
                  <label class="form-label">Objet de l'Expertise</label>
                  <Field name="subject" as="select" class="form-input">
                    <option value="">Sélectionner une option...</option>
                    <option value="collab">Collaboration de Recherche</option>
                    <option value="expertise">Expertise Technique</option>
                    <option value="recruitment">Recrutement / Stage</option>
                    <option value="other">Autre Demande</option>
                  </Field>
                  <span class="error-msg">{{ errors.subject }}</span>
                </div>

                <!-- Message -->
                <div>
                  <label class="form-label">Description Technique</label>
                  <Field name="message" as="textarea" rows="4" class="form-input" placeholder="Décrivez votre besoin..." />
                  <span class="error-msg">{{ errors.message }}</span>
                </div>

                <!-- Submit Button with Processing State -->
                <button 
                  type="submit" 
                  :disabled="isSubmitting"
                  class="w-full bg-accent hover:bg-accent-light text-white py-4 font-bold uppercase tracking-[0.2em] text-sm transition-all relative overflow-hidden group"
                >
                  <span v-if="!isSubmitting">Initialiser la Transmission</span>
                  <div v-else class="flex flex-col items-center">
                    <span class="mb-2 text-[8px] font-mono">{{ syncStatus }}</span>
                    <div class="w-full h-1 bg-white/20">
                      <div class="h-full bg-white animate-progress"></div>
                    </div>
                  </div>
                </button>
              </div>
            </Form>

            <div v-if="submitted" class="mt-6 p-4 bg-green-500/20 border border-green-500 text-green-200 text-xs font-mono uppercase tracking-widest text-center">
              [CON-SUCCESS] : Transmission effectuée avec succès.
            </div>
          </div>
        </div>

      </div>
    </main>
    
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Form, Field } from 'vee-validate'
import * as yup from 'yup'
import gsap from 'gsap'
import Navbar from '@/components/layout/Navbar.vue'
import Footer from '@/components/layout/Footer.vue'
import TextScramble from '@/components/common/TextScramble.vue'

const submitted = ref(false)
const gpsTicker = ref(null)
const syncStatus = ref('')

onMounted(() => {
  if (gpsTicker.value) {
    gsap.to(gpsTicker.value, {
      y: "-66.66%", 
      duration: 6,
      repeat: -1,
      ease: "none"
    })
  }
})

const schema = yup.object({
  name: yup.string().required('ERR_NULL_ID').min(3, 'ERR_SHORT_ID'),
  email: yup.string().required('ERR_NULL_MAIL').email('ERR_INVALID_MAIL'),
  subject: yup.string().required('ERR_OBJ_UNDEF'),
  message: yup.string().required('ERR_MSG_EMPTY').min(20, 'ERR_MSG_LOW_DENSITY')
})

const onSubmit = async (values, { resetForm }) => {
  syncStatus.value = 'INITIALIZING_HANDSHAKE...'
  await new Promise(r => setTimeout(r, 800))
  syncStatus.value = 'ENCRYPTING_PACKETS_AES256...'
  await new Promise(r => setTimeout(r, 1200))
  syncStatus.value = 'UPLOADING_TO_STNODE_BA42...'
  await new Promise(r => setTimeout(r, 1000))
  
  console.log('Form Submitted:', values)
  submitted.value = true
  syncStatus.value = ''
  resetForm()
  setTimeout(() => submitted.value = false, 5000)
}
</script>

<style scoped>
.data-grid {
  background-image: 
    linear-gradient(rgba(230,126,34,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(230,126,34,0.05) 1px, transparent 1px);
  background-size: 20px 20px;
}
.form-label {
  @apply block text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2;
}
.form-input {
  @apply w-full bg-white/5 border border-white/10 p-4 text-white text-sm focus:border-accent focus:outline-none transition-colors;
}
.error-msg {
  @apply text-red-500 text-[10px] font-mono mt-1 block;
}

@keyframes scan {
  from { transform: translateY(0); }
  to { transform: translateY(500px); }
}
.animate-scan {
  animation: scan 3s linear infinite;
}

@keyframes progress {
  0% { width: 0; }
  100% { width: 100%; }
}
.animate-progress {
  animation: progress 2.5s ease-in-out forwards;
}
</style>
