<script lang="ts" setup>
import QInputOption from "./instance"
import {computed} from "vue";

defineOptions({
  name: "QInput",
})
const props = defineProps<QInputOption>();
const emits = defineEmits(["update:modelValue"]);

const data = computed({
  get: () => `${props.modelValue || ''}`,
  set: newVal => {
    if (!props.type || props.type === 'text' || props.type === 'password') {
      if (newVal) emits("update:modelValue", `${newVal}`)
      else emits("update:modelValue", undefined)
    } else if (props.type === 'number') {
      const numVal = /^-?\d+$/.test(newVal) ? Number(newVal) : undefined
      if (numVal || numVal === 0) emits("update:modelValue", numVal)
      else emits("update:modelValue", undefined)
    }
  }
})
</script>

<template>
  <div class="main">
    <div class="label">{{ label }}</div>
    <input v-model="data" :type="type || 'text'" class="input">
  </div>
</template>

<style scoped>
.main {
  display: flex;
  align-items: center;
}

.label {
  margin-right: 10px;
}
</style>
