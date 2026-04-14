<script setup>
import { ref, computed, toRef} from 'vue'
import GlassContainer from './GlassContainer.vue'
import { useGlassSize } from '@/composables/useGlassSize'
import { useMouseTracking } from '@/composables/useMouseTracking'
import { useElasticTransform } from '@/composables/useElasticTransform'

const props = defineProps({
  displacementScale: { type: Number, default: 70 },
  blurAmount: { type: Number, default: 0.0625 },
  saturation: { type: Number, default: 140 },
  aberrationIntensity: { type: Number, default: 2 },
  elasticity: { type: Number, default: 0.15 },
  cornerRadius: { type: Number, default: 999 },
  className: { type: String, default: '' },
  padding: { type: String, default: '24px 32px' },
  style: { type: Object, default: undefined },
  overLight: { type: Boolean, default: false },
  mode: { type: String, default: 'standard' },
  onClick: { type: Function, default: undefined },
  mouseContainer: { default: null },
  globalMousePos: { type: Object, default: undefined },
  mouseOffset: { type: Object, default: undefined },
})

const glassRef = ref(null)
const isHovered = ref(false)
const isActive = ref(false)

// Glass size tracking
const glassSize = useGlassSize(glassRef)

// Mouse tracking
const externalMousePos = props.globalMousePos ? ref(props.globalMousePos) : undefined
const externalOffset = props.mouseOffset ? ref(props.mouseOffset) : undefined
const mouseContainerRef = ref(props.mouseContainer)

const { globalMousePos, mouseOffset } = useMouseTracking(
  glassRef,
  mouseContainerRef,
  externalMousePos,
  externalOffset
)

// Elastic transform - use toRef for reactivity
const elasticityRef = toRef(props, 'elasticity')
const onClickRef = toRef(props, 'onClick')

const { transform } = useElasticTransform(
  glassRef,
  globalMousePos,
  glassSize,
  elasticityRef,
  isActive,
  onClickRef
)

// Base style with transform
const baseStyle = computed(() => ({
  ...props.style,
  transform: transform.value,
  transition: 'all ease-out 0.2s',
}))

// Position styles
const positionStyles = computed(() => ({
  position: baseStyle.value.position || 'relative',
  top: baseStyle.value.top || '50%',
  left: baseStyle.value.left || '50%',
}))

// Border gradient for layer 1
const borderGradient1 = computed(() =>
  `linear-gradient(${135 + mouseOffset.value.x * 1.2}deg, rgba(255, 255, 255, 0.0) 0%, rgba(255, 255, 255, ${0.12 + Math.abs(mouseOffset.value.x) * 0.008}) ${Math.max(10, 33 + mouseOffset.value.y * 0.3)}%, rgba(255, 255, 255, ${0.4 + Math.abs(mouseOffset.value.x) * 0.012}) ${Math.min(90, 66 + mouseOffset.value.y * 0.4)}%, rgba(255, 255, 255, 0.0) 100%)`
)

// Border gradient for layer 2
const borderGradient2 = computed(() =>
  `linear-gradient(${135 + mouseOffset.value.x * 1.2}deg, rgba(255, 255, 255, 0.0) 0%, rgba(255, 255, 255, ${0.32 + Math.abs(mouseOffset.value.x) * 0.008}) ${Math.max(10, 33 + mouseOffset.value.y * 0.3)}%, rgba(255, 255, 255, ${0.6 + Math.abs(mouseOffset.value.x) * 0.012}) ${Math.min(90, 66 + mouseOffset.value.y * 0.4)}%, rgba(255, 255, 255, 0.0) 100%)`
)

// Border common inline styles (mask + shadow, same for both layers)
const borderMaskStyle = {
  padding: '1.5px',
  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
  WebkitMaskComposite: 'xor',
  maskComposite: 'exclude',
  boxShadow: '0 0 0 0.5px rgba(255, 255, 255, 0.5) inset, 0 1px 3px rgba(255, 255, 255, 0.25) inset, 0 1px 4px rgba(0, 0, 0, 0.35)',
  pointerEvents: 'none',
}
</script>

<template>
  <!-- Over light effect layer 1 -->
  <div
    :style="{
      ...positionStyles,
      height: `${glassSize.height}px`,
      width: `${glassSize.width}px`,
      borderRadius: `${cornerRadius}px`,
      transform: baseStyle.transform,
      transition: baseStyle.transition,
      backgroundColor: 'rgb(0, 0, 0)',
      pointerEvents: 'none',
      opacity: overLight ? 0.2 : 0,
    }"
  />
  <!-- Over light effect layer 2 -->
  <div
    :style="{
      ...positionStyles,
      height: `${glassSize.height}px`,
      width: `${glassSize.width}px`,
      borderRadius: `${cornerRadius}px`,
      transform: baseStyle.transform,
      transition: baseStyle.transition,
      backgroundColor: 'rgb(0, 0, 0)',
      pointerEvents: 'none',
      mixBlendMode: 'overlay',
      opacity: overLight ? 1 : 0,
    }"
  />

  <GlassContainer
    :ref="(el) => { glassRef = el?.$el || el }"
    :class-name="className"
    :style="baseStyle"
    :corner-radius="cornerRadius"
    :displacement-scale="overLight ? displacementScale * 0.5 : displacementScale"
    :blur-amount="blurAmount"
    :saturation="saturation"
    :aberration-intensity="aberrationIntensity"
    :glass-size="glassSize"
    :padding="padding"
    :mouse-offset="mouseOffset"
    :active="isActive"
    :over-light="overLight"
    :on-click="onClick"
    :mode="mode"
    @mouse-enter="isHovered = true"
    @mouse-leave="isHovered = false"
    @mouse-down="isActive = true"
    @mouse-up="isActive = false"
  >
    <slot />
  </GlassContainer>

  <!-- Border layer 1 -->
  <div
    :style="{
      ...positionStyles,
      ...borderMaskStyle,
      height: `${glassSize.height}px`,
      width: `${glassSize.width}px`,
      borderRadius: `${cornerRadius}px`,
      transform: baseStyle.transform,
      transition: baseStyle.transition,
      mixBlendMode: 'screen',
      opacity: 0.2,
      background: borderGradient1,
    }"
  />

  <!-- Border layer 2 -->
  <div
    :style="{
      ...positionStyles,
      ...borderMaskStyle,
      height: `${glassSize.height}px`,
      width: `${glassSize.width}px`,
      borderRadius: `${cornerRadius}px`,
      transform: baseStyle.transform,
      transition: baseStyle.transition,
      mixBlendMode: 'overlay',
      background: borderGradient2,
    }"
  />

  <!-- Hover effects (only when onClick is provided) -->
  <template v-if="onClick">
    <div
      :style="{
        ...positionStyles,
        height: `${glassSize.height}px`,
        width: `${glassSize.width + 1}px`,
        borderRadius: `${cornerRadius}px`,
        transform: baseStyle.transform,
        pointerEvents: 'none',
        transition: 'all 0.2s ease-out',
        opacity: isHovered || isActive ? 0.5 : 0,
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 50%)',
        mixBlendMode: 'overlay',
      }"
    />
    <div
      :style="{
        ...positionStyles,
        height: `${glassSize.height}px`,
        width: `${glassSize.width + 1}px`,
        borderRadius: `${cornerRadius}px`,
        transform: baseStyle.transform,
        pointerEvents: 'none',
        transition: 'all 0.2s ease-out',
        opacity: isActive ? 0.5 : 0,
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 80%)',
        mixBlendMode: 'overlay',
      }"
    />
    <div
      :style="{
        ...baseStyle,
        height: `${glassSize.height}px`,
        width: `${glassSize.width + 1}px`,
        borderRadius: `${cornerRadius}px`,
        position: baseStyle.position,
        top: baseStyle.top,
        left: baseStyle.left,
        pointerEvents: 'none',
        transition: 'all 0.2s ease-out',
        opacity: isHovered ? 0.4 : isActive ? 0.8 : 0,
        backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)',
        mixBlendMode: 'overlay',
      }"
    />
  </template>
</template>
