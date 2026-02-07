<template>
  <component :is="tag" ref="element" :class="customClass">
    {{ displayText }}
  </component>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  text: { type: String, required: true },
  tag: { type: String, default: 'span' },
  customClass: { type: String, default: '' },
  delay: { type: Number, default: 0 },
  trigger: { type: Boolean, default: true }
})

const displayText = ref('')
const chars = "!<>-_\\/[]{}—=+*^?#________"

const scramble = () => {
  let iteration = 0
  const finalTitle = props.text
  
  const interval = setInterval(() => {
    displayText.value = finalTitle.split("")
      .map((letter, index) => {
        if(index < iteration) return finalTitle[index]
        return chars[Math.floor(Math.random() * chars.length)]
      }).join("")
    
    if(iteration >= finalTitle.length) clearInterval(interval)
    iteration += 1 / 3
  }, 30)
}

onMounted(() => {
  if (props.trigger) {
    setTimeout(scramble, props.delay)
  }
})

watch(() => props.trigger, (newVal) => {
  if (newVal) scramble()
})
</script>
