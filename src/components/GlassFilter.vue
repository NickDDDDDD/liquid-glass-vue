<script setup>
import { computed } from 'vue'
import { getDisplacementMap } from '@/utils/displacementMap'

const props = defineProps({
  id: { type: String, required: true },
  displacementScale: { type: Number, required: true },
  aberrationIntensity: { type: Number, required: true },
  width: { type: Number, required: true },
  height: { type: Number, required: true },
  mode: { type: String, required: true },
  shaderMapUrl: { type: String, default: undefined },
})

const displacementMapUrl = computed(() =>
  getDisplacementMap(props.mode, props.shaderMapUrl)
)

const edgeMaskOffset = computed(() =>
  Math.max(30, 80 - props.aberrationIntensity * 2)
)

const aberrationTable = computed(() =>
  `0 ${props.aberrationIntensity * 0.05} 1`
)

const blurStdDeviation = computed(() =>
  Math.max(0.1, 0.5 - props.aberrationIntensity * 0.1)
)

const displacementScaleValue = computed(() =>
  props.displacementScale * (props.mode === 'shader' ? 1 : -1)
)

const greenDisplacementScale = computed(() =>
  props.displacementScale * ((props.mode === 'shader' ? 1 : -1) - props.aberrationIntensity * 0.05)
)

const blueDisplacementScale = computed(() =>
  props.displacementScale * ((props.mode === 'shader' ? 1 : -1) - props.aberrationIntensity * 0.1)
)
</script>

<template>
  <svg
    :style="{ position: 'absolute', width, height }"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="`${id}-edge-mask`" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="black" stop-opacity="0" />
        <stop :offset="`${edgeMaskOffset}%`" stop-color="black" stop-opacity="0" />
        <stop offset="100%" stop-color="white" stop-opacity="1" />
      </radialGradient>

      <filter
        :id="id"
        x="-35%"
        y="-35%"
        width="170%"
        height="170%"
        color-interpolation-filters="sRGB"
      >
        <!-- Displacement map -->
        <feImage
          x="0"
          y="0"
          width="100%"
          height="100%"
          result="DISPLACEMENT_MAP"
          :href="displacementMapUrl"
          preserveAspectRatio="xMidYMid slice"
        />

        <!-- Edge intensity -->
        <feColorMatrix
          in="DISPLACEMENT_MAP"
          type="matrix"
          values="0.3 0.3 0.3 0 0 0.3 0.3 0.3 0 0 0.3 0.3 0.3 0 0 0 0 0 1 0"
          result="EDGE_INTENSITY"
        />

        <!-- Edge mask -->
        <feComponentTransfer in="EDGE_INTENSITY" result="EDGE_MASK">
          <feFuncA type="discrete" :table-values="aberrationTable" />
        </feComponentTransfer>

        <!-- Center original -->
        <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />

        <!-- Red channel displacement -->
        <feDisplacementMap
          in="SourceGraphic"
          in2="DISPLACEMENT_MAP"
          :scale="displacementScaleValue"
          xChannelSelector="R"
          yChannelSelector="B"
          result="RED_DISPLACED"
        />
        <feColorMatrix
          in="RED_DISPLACED"
          type="matrix"
          values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
          result="RED_CHANNEL"
        />

        <!-- Green channel displacement -->
        <feDisplacementMap
          in="SourceGraphic"
          in2="DISPLACEMENT_MAP"
          :scale="greenDisplacementScale"
          xChannelSelector="R"
          yChannelSelector="B"
          result="GREEN_DISPLACED"
        />
        <feColorMatrix
          in="GREEN_DISPLACED"
          type="matrix"
          values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"
          result="GREEN_CHANNEL"
        />

        <!-- Blue channel displacement -->
        <feDisplacementMap
          in="SourceGraphic"
          in2="DISPLACEMENT_MAP"
          :scale="blueDisplacementScale"
          xChannelSelector="R"
          yChannelSelector="B"
          result="BLUE_DISPLACED"
        />
        <feColorMatrix
          in="BLUE_DISPLACED"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"
          result="BLUE_CHANNEL"
        />

        <!-- Combine channels -->
        <feBlend in="GREEN_CHANNEL" in2="BLUE_CHANNEL" mode="screen" result="GB_COMBINED" />
        <feBlend in="RED_CHANNEL" in2="GB_COMBINED" mode="screen" result="RGB_COMBINED" />

        <!-- Blur -->
        <feGaussianBlur in="RGB_COMBINED" :std-deviation="blurStdDeviation" result="ABERRATED_BLURRED" />

        <!-- Apply edge mask -->
        <feComposite in="ABERRATED_BLURRED" in2="EDGE_MASK" operator="in" result="EDGE_ABERRATION" />

        <!-- Inverted mask -->
        <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
          <feFuncA type="table" table-values="1 0" />
        </feComponentTransfer>
        <feComposite in="CENTER_ORIGINAL" in2="INVERTED_MASK" operator="in" result="CENTER_CLEAN" />

        <!-- Final combine -->
        <feComposite in="EDGE_ABERRATION" in2="CENTER_CLEAN" operator="over" />
      </filter>
    </defs>
  </svg>
</template>
