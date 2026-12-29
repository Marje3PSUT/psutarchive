<script setup lang="ts">
const { getSupportUrl, toastIsOpen, dismissDownloadToast } = useSupport();
const route = useRoute();

const dialog = shallowRef<HTMLDialogElement | null>(null);

watch(
  toastIsOpen,
  (isOpen) => {
    if (!isOpen) return;

    dialog.value = document.querySelector<HTMLDialogElement>('dialog[open]');
    dialog.value?.addEventListener('close', () => (dialog.value = null), { once: true });
  },
  { flush: 'sync' },
);

watch(
  () => route.path,
  () => {
    toastIsOpen.value = false;
    dialog.value = null;
  },
);
</script>

<template>
  <ClientOnly>
    <Teleport :to="dialog || 'body'" :disabled="!dialog">
      <div role="status">
        <div v-if="toastIsOpen" class="support-toast" :class="dialog ? 'max-sm:top-4 sm:bottom-4' : 'bottom-4'">
          <Icon name="ion:heart" size="24" class="min-w-[24px] text-accent" />
          <p class="text-sm">
            {{ $t('support.download.message') }}
            <a :href="getSupportUrl('download')" target="_blank" rel="noopener" class="link font-bold">
              {{ $t('support.download.link') }}
              <span class="sr-only">{{ $t('support.new-tab') }}</span>
            </a>
          </p>
          <button
            type="button"
            class="btn btn-circle btn-ghost btn-sm text-xl ms-auto"
            :aria-label="$t('support.close')"
            @click="dismissDownloadToast"
          >
            <Icon name="ion:close" />
          </button>
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<style scoped lang="postcss">
.support-toast {
  @apply fixed z-30 start-4 end-4 sm:start-auto sm:w-96;
  @apply flex items-center gap-3 p-4;
  @apply rounded-box shadow-xl bg-base-100 text-base-content;
  @apply border border-accent;
}
</style>
