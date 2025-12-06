<template>
  <button @click="count++">
    {{ label || 'Clicked' }} {{ count }} times
  </button>
</template>

<script lang="ts">
    export default {
        name: 'TestButton',
    };
</script>
<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ label?: string }>()

const count = ref(0)
</script>

<style scoped>
button {
  background-color: #42b883;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>