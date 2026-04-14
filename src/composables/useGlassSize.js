import { ref, onMounted, onUnmounted } from 'vue'

export function useGlassSize(glassRef) {
  const size = ref({ width: 270, height: 69 })

  const updateSize = () => {
    if (glassRef.value) {
      const rect = glassRef.value.getBoundingClientRect()
      size.value = { width: rect.width, height: rect.height }
    }
  }

  onMounted(() => {
    updateSize()
    window.addEventListener('resize', updateSize)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateSize)
  })

  return size
}
