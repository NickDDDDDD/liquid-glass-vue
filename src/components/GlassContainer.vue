<script setup>
import { ref, computed, watch } from 'vue'
import GlassFilter from './GlassFilter.vue'
import { useUniqueId } from '@/composables/useUniqueId'
import { generateShaderDisplacementMap } from '@/utils/shaderUtils'

const props = defineProps({
  className: { type: String, default: '' },
  style: { type: Object, default: undefined },
  displacementScale: { type: Number, default: 25 },
  blurAmount: { type: Number, default: 12 },
  saturation: { type: Number, default: 180 },
  aberrationIntensity: { type: Number, default: 2 },
  mouseOffset: { type: Object, default: undefined },
  active: { type: Boolean, default: false },
  overLight: { type: Boolean, default: false },
  cornerRadius: { type: Number, default: 999 },
  padding: { type: String, default: '24px 32px' },
  glassSize: { type: Object, default: () => ({ width: 270, height: 69 }) },
  mode: { type: String, default: 'standard' },
  onClick: { type: Function, default: undefined },
})

const emit = defineEmits(['mouseEnter', 'mouseLeave', 'mouseDown', 'mouseUp'])

const filterId = useUniqueId('glass-filter')
const shaderMapUrl = ref('')

const isFirefox = typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().includes('firefox')

// Generate shader displacement map when in shader mode
watch(
  () => [props.mode, props.glassSize.width, props.glassSize.height],
  () => {
    if (props.mode === 'shader') {
      const url = generateShaderDisplacementMap(props.glassSize.width, props.glassSize.height)
      shaderMapUrl.value = url
    }
  },
  { immediate: true }
)

const backdropStyle = computed(() => ({
  filter: isFirefox ? null : `url(#${filterId.value})`,
  backdropFilter: `blur(${(props.overLight ? 12 : 4) + props.blurAmount * 32}px) saturate(${props.saturation}%)`,
}))
</script>

<template>
  <div
    :class="`glass-container ${className} ${active ? 'active' : ''}`"
    :style="{
      ...style,
      cursor: onClick ? 'pointer' : undefined,
    }"
    @click="onClick"
  >
    <GlassFilter
      :mode="mode"
      :id="filterId"
      :displacement-scale="displacementScale"
      :aberration-intensity="aberrationIntensity"
      :width="glassSize.width"
      :height="glassSize.height"
      :shader-map-url="shaderMapUrl"
    />

    <div
      class="glass"
      :style="{
        borderRadius: `${cornerRadius}px`,
        padding,
        boxShadow: overLight ? '0px 16px 70px rgba(0, 0, 0, 0.75)' : '0px 12px 40px rgba(0, 0, 0, 0.25)',
      }"
      @mouseenter="emit('mouseEnter')"
      @mouseleave="emit('mouseLeave')"
      @mousedown="emit('mouseDown')"
      @mouseup="emit('mouseUp')"
    >
      <!-- backdrop layer that gets wiggly -->
      <span
        class="glass__warp"
        :style="{
          ...backdropStyle,
        }"
      />

      <!-- user content stays sharp -->
      <div
        class="glass__content"
        :style="{
          textShadow: overLight ? '0px 2px 12px rgba(0, 0, 0, 0)' : '0px 2px 12px rgba(0, 0, 0, 0.4)',
        }"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
@glass-shadow: 0px 12px 40px rgba(0, 0, 0, 0.25);
@glass-shadow-over-light: 0px 16px 70px rgba(0, 0, 0, 0.75);
@glass-text-shadow: 0px 2px 12px rgba(0, 0, 0, 0.4);
@glass-text-shadow-over-light: 0px 2px 12px rgba(0, 0, 0, 0);
@glass-transition: all 0.2s ease-in-out;
@glass-font: 500 20px/1 system-ui;

.glass-container {
  position: relative;
}

.glass {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 24px;
  overflow: hidden;
  transition: @glass-transition;
  user-select: none;
}

.glass__warp {
  position: absolute;
  inset: 0;
}

.glass__content {
  position: relative;
  z-index: 1;
  font: @glass-font;
  color: white;
  transition-property: all;
  transition-duration: 150ms;
  transition-timing-function: ease-in-out;
}
</style>
