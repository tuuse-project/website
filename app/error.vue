<template>
    <HeaderComponent></HeaderComponent>
  <div class="error-wrapper">
    <h1>{{ error?.statusCode || 404 }}</h1>
    <p>
      {{ error?.statusCode === 404
        ? 'Page was not found'
        : 'Something went wrong'
      }}
    </p>
  </div>
  <FooterComponent></FooterComponent>
</template>

<script setup lang="ts">
import HeaderComponent from './components/layout/HeaderComponent.vue';
import FooterComponent from './components/layout/FooterComponent.vue';
defineProps<{
  error: {
    statusCode: number
    statusMessage?: string
  }
}>()

useHead({
  title: '404',
})
</script>

<style scoped>
.error-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 70vh;
}

.error-wrapper h1 {
  font-weight: bold;
  font-size: 3rem;
}
</style>