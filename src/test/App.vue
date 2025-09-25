<script lang="ts" setup>
import QInput from "../components/input/QInput.vue";
import {ref} from "vue";

const data = ref()
</script>

<template>
  <div>
    <h1>hello</h1>
    <br>
    <q-input v-model="data" label="姓名" type="number"/>
    <br>
    {{ data }}
    <br>
    {{ typeof data }}
  </div>
</template>

<style scoped>

</style>
