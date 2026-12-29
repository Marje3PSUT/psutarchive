<script lang="ts" setup>
defineProps({
  /** Accessible name of the announcement region */
  label: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: 'ion:speakerphone',
  },
  link: {
    type: String,
    default: '',
  },
  linkText: {
    type: String,
    default: '',
  },
});

defineEmits(['close']);
</script>

<template>
  <section class="announcement-container" :aria-label="label">
    <Icon :name="icon" size="24" class="min-w-[24px]" />
    <p class="text-sm">
      {{ message }}
      <a v-if="link" :href="link" target="_blank" rel="noopener" class="link font-bold">
        {{ linkText }}
        <span class="sr-only">{{ $t('support.new-tab') }}</span>
      </a>
    </p>
    <!-- close -->
    <button type="button" :aria-label="$t('support.close')" class="btn btn-circle ms-auto" @click="$emit('close')">
      <Icon name="ion:close" />
    </button>
  </section>
</template>

<style lang="postcss" scoped>
.announcement-container {
  @apply flex flex-row gap-2 items-center;
  @apply px-4 py-0.5;
  @apply bg-primary-focus text-primary-content;
}
.btn {
  @apply btn-ghost btn-sm;
  @apply cursor-pointer text-xl;
  @apply hover:bg-primary-content hover:text-primary;
}
</style>
