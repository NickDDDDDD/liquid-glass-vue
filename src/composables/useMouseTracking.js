import { ref, onMounted, onUnmounted, watch } from 'vue'

export function useMouseTracking(
  containerRef,
  mouseContainer,
  externalMousePos,
  externalOffset
) {
  const internalMousePos = ref({ x: 0, y: 0 })
  const internalOffset = ref({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const container = mouseContainer?.value || containerRef.value
    if (!container) return

    const rect = container.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    internalOffset.value = {
      x: ((e.clientX - centerX) / rect.width) * 100,
      y: ((e.clientY - centerY) / rect.height) * 100
    }

    internalMousePos.value = {
      x: e.clientX,
      y: e.clientY
    }
  }

  const setupTracking = () => {
    if (externalMousePos && externalOffset) return

    const container = mouseContainer?.value || containerRef.value
    if (!container) return

    container.addEventListener('mousemove', handleMouseMove)
  }

  const cleanupTracking = () => {
    const container = mouseContainer?.value || containerRef.value
    if (container) {
      container.removeEventListener('mousemove', handleMouseMove)
    }
  }

  onMounted(() => {
    setupTracking()
  })

  onUnmounted(() => {
    cleanupTracking()
  })

  // Re-setup when mouseContainer changes
  if (mouseContainer) {
    watch(mouseContainer, () => {
      cleanupTracking()
      setupTracking()
    })
  }

  return {
    globalMousePos: externalMousePos || internalMousePos,
    mouseOffset: externalOffset || internalOffset
  }
}
