<script setup lang="ts">
const { getSupportUrl, isBannerActive, isBannerDismissed, dismissBanner, bannerHeadScript } = useSupport();

const open = useState('support-banner', isBannerActive);

if (open.value) {
  useHead({ script: [{ innerHTML: bannerHeadScript }] });
}

onMounted(() => {
  if (isBannerDismissed()) open.value = false;
});

const close = () => {
  open.value = false;
  dismissBanner();
};
</script>

<template>
  <HomeAnnouncement
    v-if="open"
    class="support-banner"
    icon="ion:heart"
    :label="$t('support.label')"
    :message="$t('support.banner.message')"
    :link="getSupportUrl('banner')"
    :link-text="$t('support.banner.link')"
    @close="close"
  />
</template>

<style>
.support-banner-dismissed .support-banner {
  display: none;
}
</style>
