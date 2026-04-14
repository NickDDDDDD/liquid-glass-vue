import { computed } from 'vue'

export function useElasticTransform(
  glassRef,
  globalMousePos,
  glassSize,
  elasticity,
  isActive,
  onClick
) {
  // Calculate fade-in factor based on distance from element edges
  const calculateFadeInFactor = () => {
    if (!globalMousePos.value.x || !globalMousePos.value.y || !glassRef.value) {
      return 0
    }

    const rect = glassRef.value.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2
    const pillWidth = glassSize.value.width
    const pillHeight = glassSize.value.height

    const edgeDistanceX = Math.max(0, Math.abs(globalMousePos.value.x - pillCenterX) - pillWidth / 2)
    const edgeDistanceY = Math.max(0, Math.abs(globalMousePos.value.y - pillCenterY) - pillHeight / 2)
    const edgeDistance = Math.sqrt(edgeDistanceX * edgeDistanceX + edgeDistanceY * edgeDistanceY)

    const activationZone = 200
    return edgeDistance > activationZone ? 0 : 1 - edgeDistance / activationZone
  }

  // Calculate elastic translation
  const calculateElasticTranslation = () => {
    if (!glassRef.value) {
      return { x: 0, y: 0 }
    }

    const fadeInFactor = calculateFadeInFactor()
    const rect = glassRef.value.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2

    return {
      x: (globalMousePos.value.x - pillCenterX) * elasticity.value * 0.1 * fadeInFactor,
      y: (globalMousePos.value.y - pillCenterY) * elasticity.value * 0.1 * fadeInFactor,
    }
  }

  // Calculate directional scaling based on mouse position
  const calculateDirectionalScale = () => {
    if (!globalMousePos.value.x || !globalMousePos.value.y || !glassRef.value) {
      return "scale(1)"
    }

    const rect = glassRef.value.getBoundingClientRect()
    const pillCenterX = rect.left + rect.width / 2
    const pillCenterY = rect.top + rect.height / 2
    const pillWidth = glassSize.value.width
    const pillHeight = glassSize.value.height

    const deltaX = globalMousePos.value.x - pillCenterX
    const deltaY = globalMousePos.value.y - pillCenterY

    // Calculate distance from mouse to pill edges (not center)
    const edgeDistanceX = Math.max(0, Math.abs(deltaX) - pillWidth / 2)
    const edgeDistanceY = Math.max(0, Math.abs(deltaY) - pillHeight / 2)
    const edgeDistance = Math.sqrt(edgeDistanceX * edgeDistanceX + edgeDistanceY * edgeDistanceY)

    // Activation zone: 200px from edges
    const activationZone = 200

    // If outside activation zone, no effect
    if (edgeDistance > activationZone) {
      return "scale(1)"
    }

    // Calculate fade-in factor (1 at edge, 0 at activation zone boundary)
    const fadeInFactor = 1 - edgeDistance / activationZone

    // Normalize the deltas for direction
    const centerDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    if (centerDistance === 0) {
      return "scale(1)"
    }

    const normalizedX = deltaX / centerDistance
    const normalizedY = deltaY / centerDistance

    // Calculate stretch factors with fade-in
    const stretchIntensity = Math.min(centerDistance / 300, 1) * elasticity.value * fadeInFactor

    // X-axis scaling: stretch horizontally when moving left/right, compress when moving up/down
    const scaleX = 1 + Math.abs(normalizedX) * stretchIntensity * 0.3 - Math.abs(normalizedY) * stretchIntensity * 0.15

    // Y-axis scaling: stretch vertically when moving up/down, compress when moving left/right
    const scaleY = 1 + Math.abs(normalizedY) * stretchIntensity * 0.3 - Math.abs(normalizedX) * stretchIntensity * 0.15

    return `scaleX(${Math.max(0.8, scaleX)}) scaleY(${Math.max(0.8, scaleY)})`
  }

  // Calculate transform style
  const transform = computed(() => {
    const translation = calculateElasticTranslation()
    const scale = isActive.value && onClick?.value
      ? 'scale(0.96)'
      : calculateDirectionalScale()

    return `translate(calc(-50% + ${translation.x}px), calc(-50% + ${translation.y}px)) ${scale}`
  })

  return {
    transform
  }
}
