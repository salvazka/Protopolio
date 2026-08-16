<script lang="ts">
  import type { Project } from '$lib/types/project';
  import { statusLabels } from '$lib/types/project';

  let { project }: { project: Project } = $props();

  let videoRef = $state<HTMLVideoElement | null>(null);
  let isHovered = $state(false);
  let videoError = $state(false);

  function handleMouseEnter() {
    isHovered = true;
    if (videoRef && !videoError) {
      videoRef.play().catch(() => { videoError = true; });
    }
  }

  function handleMouseLeave() {
    isHovered = false;
    if (videoRef) {
      videoRef.pause();
      videoRef.currentTime = 0;
    }
  }
</script>

<article
  class="group relative w-full flex flex-col gap-[var(--spacing-12)]"
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
  onfocusout={handleMouseLeave}
>
  <!-- Media Area: The image IS the card (0px radius, no border) -->
  <a
    href="/projects/{project.slug}"
    class="block relative aspect-video overflow-hidden bg-graphite w-full"
    style="border-radius: var(--radius-cards);"
    onfocusin={handleMouseEnter}
  >
    <!-- Poster -->
    <img
      src={project.demoVideo.poster}
      alt="{project.title} preview"
      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      style="transition-timing-function: var(--ease-enter);"
      loading="lazy"
    />

    <!-- Fallback typographic poster -->
    <div class="absolute inset-0 flex items-center justify-center bg-graphite -z-10">
      <span class="type-heading-lg text-stone/20">{project.title[0]}</span>
    </div>

    <!-- Dark overlay for readability -->
    <div class="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/20 to-transparent transition-opacity duration-500 group-hover:from-onyx/95" style="transition-timing-function: var(--ease-enter);"></div>

    <!-- Achievement badge -->
    {#if project.achievement}
      <div class="absolute top-[var(--spacing-12)] left-[var(--spacing-12)]">
        <div class="bg-ember-orange px-[var(--spacing-12)] py-[var(--spacing-6)]" style="border-radius: var(--radius-badges);">
          <span class="type-micro-bold text-onyx">
            🏆 {project.achievement}
          </span>
        </div>
      </div>
    {/if}

    <!-- Duration badge -->
    <div class="absolute top-[var(--spacing-12)] right-[var(--spacing-12)] bg-onyx/80 backdrop-blur-md px-[var(--spacing-12)] py-[var(--spacing-6)]" style="border-radius: var(--radius-badges);">
      <span class="type-micro text-ash">▶ {project.demoVideo.durationLabel}</span>
    </div>

    <!-- Bottom metadata -->
    <div class="absolute bottom-0 left-0 right-0 p-[var(--spacing-18)] md:p-[var(--spacing-24)]">
      <!-- Title -->
      <h3 class="type-heading-sm text-pure-white mb-[var(--spacing-6)]">
        {project.title}
      </h3>

      <!-- Summary -->
      <p class="type-body-sm text-ash/80 line-clamp-2 mb-[var(--spacing-12)]" style="line-height: 1.3;">
        {project.summary}
      </p>

      <!-- Meta row -->
      <div class="flex items-center gap-[var(--spacing-18)] flex-wrap">
        <div class="flex items-center gap-[var(--spacing-6)]">
          <span class="w-[6px] h-[6px] bg-ember-orange rounded-full" aria-hidden="true"></span>
          <span class="type-micro text-ember-orange">
            {statusLabels[project.status]}
          </span>
        </div>
        <span class="type-micro text-ash/80">{project.role}</span>
        {#if project.year}
          <span class="type-micro text-ash/80">{project.year}</span>
        {/if}
      </div>
    </div>
  </a>

  <!-- Ghost Text Links (CTAs) -->
  <div class="flex gap-[var(--spacing-18)] px-[var(--spacing-6)]">
    <a
      href="/projects/{project.slug}"
      class="type-caption text-stone hover:text-pure-white transition-colors duration-300 relative after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-px after:bg-pure-white/0 hover:after:bg-pure-white/100"
    >
      VIEW CASE STUDY ↗
    </a>
    <a
      href="/projects/{project.slug}#demo"
      class="type-caption text-stone hover:text-ember-orange transition-colors duration-300 relative after:absolute after:bottom-[-2px] after:left-0 after:w-full after:h-px after:bg-ember-orange/0 hover:after:bg-ember-orange/100"
    >
      WATCH DEMO ↗
    </a>
  </div>
</article>
