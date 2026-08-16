<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { statusLabels } from '$lib/types/project';
  import SiteFooter from '$lib/components/SiteFooter.svelte';

  let { data } = $props();
  $effect(() => {
    window.scrollTo(0, 0);
  });

  let videoRef = $state<HTMLVideoElement | null>(null);
  let videoError = $state(false);
  let isPlaying = $state(false);

  function togglePlay() {
    if (!videoRef) return;
    if (isPlaying) {
      videoRef.pause();
    } else {
      videoRef.play().catch(() => { videoError = true; });
    }
    isPlaying = !isPlaying;
  }

  function isPlaceholder(text: string): boolean {
    return text.startsWith('[') && text.endsWith(']');
  }
</script>

<svelte:head>
  <title>{data.project.title} — Sandy Ramadhan</title>
  <meta name="description" content={data.project.summary} />
  <meta property="og:title" content="{data.project.title} — Sandy Ramadhan" />
  <meta property="og:description" content={data.project.summary} />
</svelte:head>

<article class="min-h-screen">
  <!-- ========== PROJECT HERO ========== -->
  <section class="pt-[var(--spacing-120)] pb-[var(--spacing-96)] md:pt-[160px] md:pb-[var(--spacing-120)] px-[var(--spacing-24)] relative" style="background-color: var(--surface-dark-hero);">
    <div class="max-w-[var(--page-max-width)] mx-auto">
      <!-- Back link -->
      <a
        href="/#work"
        class="inline-flex items-center gap-[var(--spacing-12)] type-micro text-ash hover:text-ember-orange transition-colors mb-[var(--spacing-72)]"
        use:reveal
      >
        ← BACK TO WORK
      </a>

      <!-- Achievement -->
      {#if data.project.achievement}
        <div class="flex items-center gap-[var(--spacing-12)] mb-[var(--spacing-24)]" use:reveal={{ delay: 50 }}>
          <span class="text-lg" aria-hidden="true">🏆</span>
          <span class="type-micro text-ember-orange">
            {data.project.achievement}
          </span>
        </div>
      {/if}

      <!-- Title -->
      <h1
        class="type-heading-xl text-gradient-display mb-[var(--spacing-24)]"
        use:reveal={{ delay: 100 }}
      >
        {data.project.title.toUpperCase()}
      </h1>

      <!-- Summary -->
      <p class="type-body text-ash max-w-3xl mb-[var(--spacing-60)]" style="line-height: 1.4;" use:reveal={{ delay: 150 }}>
        {data.project.summary}
      </p>

      <!-- Meta grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-[var(--spacing-24)] border-t border-silver-mist/10 pt-[var(--spacing-24)]" use:reveal={{ delay: 200 }}>
        <div>
          <span class="type-micro text-stone block mb-[var(--spacing-6)] tracking-[0.2em]">CATEGORY</span>
          <div class="flex flex-wrap gap-[var(--spacing-6)]">
            {#each data.project.category as cat}
              <span class="type-micro text-fog">{cat}</span>
              {#if data.project.category.indexOf(cat) < data.project.category.length - 1}
                <span class="text-stone">/</span>
              {/if}
            {/each}
          </div>
        </div>
        <div>
          <span class="type-micro text-stone block mb-[var(--spacing-6)] tracking-[0.2em]">ROLE</span>
          <span class="type-micro text-fog">{data.project.role}</span>
        </div>
        <div>
          <span class="type-micro text-stone block mb-[var(--spacing-6)] tracking-[0.2em]">STATUS</span>
          <div class="flex items-center gap-[var(--spacing-6)]">
            <span class="w-[6px] h-[6px] bg-ember-orange" aria-hidden="true"></span>
            <span class="type-micro text-ember-orange">{statusLabels[data.project.status]}</span>
          </div>
        </div>
        {#if data.project.year}
          <div>
            <span class="type-micro text-stone block mb-[var(--spacing-6)] tracking-[0.2em]">YEAR</span>
            <span class="type-micro text-fog">{data.project.year}</span>
          </div>
        {/if}
      </div>

      <!-- Technology tags -->
      {#if data.project.technologies.length > 0}
        <div class="flex flex-wrap gap-[var(--spacing-12)] mt-[var(--spacing-24)]" use:reveal={{ delay: 250 }}>
          {#each data.project.technologies as tech}
            <span class="type-micro bg-graphite text-fog px-[var(--spacing-18)] py-[var(--spacing-6)] border border-silver-mist/10">
              {tech}
            </span>
          {/each}
        </div>
      {/if}
    </div>
  </section>

  <!-- ========== DEMO VIDEO ========== -->
  <section id="demo" class="py-[var(--spacing-96)] md:py-[var(--spacing-120)] px-[var(--spacing-24)]" style="background-color: var(--color-graphite);">
    <div class="max-w-[var(--page-max-width)] mx-auto" use:reveal>
      <h2 class="type-micro text-stone mb-[var(--spacing-24)] tracking-[0.2em]">DEMO VIDEO</h2>

      <div class="relative aspect-video bg-onyx overflow-hidden" style="border-radius: var(--radius-cards);">
        {#if videoError}
          <!-- Video error state -->
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center p-[var(--spacing-48)]">
            <p class="type-caption text-ash mb-[var(--spacing-12)]">Demo video could not be loaded.</p>
            <p class="type-micro text-stone">The written case study is still available below.</p>
          </div>
        {:else}
          <!-- Video player -->
          <video
            bind:this={videoRef}
            src={data.project.demoVideo.src}
            poster={data.project.demoVideo.poster}
            muted
            playsinline
            controls
            preload="none"
            class="w-full h-full object-cover"
            onerror={() => { videoError = true; }}
          >
            {#if data.project.demoVideo.captionSrc}
              <track kind="captions" src={data.project.demoVideo.captionSrc} srclang="en" label="English" />
            {/if}
            <p>Your browser does not support the video element.</p>
          </video>

          <!-- Fallback poster if no video -->
          <div class="absolute inset-0 flex flex-col items-center justify-center bg-onyx -z-10">
            <span class="type-display text-stone/20 mb-[var(--spacing-24)]">{data.project.title[0]}</span>
            <span class="type-caption text-stone">
              DEMO VIDEO IN PREPARATION
            </span>
          </div>
        {/if}

        <!-- Duration label -->
        <div class="absolute bottom-[var(--spacing-18)] right-[var(--spacing-18)] bg-onyx/70 backdrop-blur-sm px-[var(--spacing-12)] py-[var(--spacing-6)] pointer-events-none" style="border-radius: var(--radius-badges);">
          <span class="type-micro text-ash">{data.project.demoVideo.durationLabel}</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== CASE STUDY ========== -->
  <section class="text-onyx py-[var(--spacing-96)] md:py-[var(--spacing-120)] px-[var(--spacing-24)]" style="background-color: var(--surface-page-canvas);">
    <div class="max-w-[var(--page-max-width)] mx-auto">
      <div class="grid md:grid-cols-3 gap-[var(--spacing-48)] md:gap-[var(--spacing-96)]">
        <!-- Main content (2 cols) -->
        <div class="md:col-span-2 space-y-[var(--spacing-72)]">
          <!-- Overview -->
          <div use:reveal>
            <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">OVERVIEW</h2>
            <hr class="hairline mb-[var(--spacing-24)]" />
            <div>
              <p class="type-body-sm text-graphite" style="line-height: 1.6;">{data.project.description}</p>
            </div>
          </div>

          <!-- Problem -->
          {#if !isPlaceholder(data.project.problem)}
            <div use:reveal>
              <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">PROBLEM</h2>
              <hr class="hairline mb-[var(--spacing-24)]" />
              <div>
                <p class="type-body-sm text-graphite" style="line-height: 1.6;">{data.project.problem}</p>
              </div>
            </div>
          {/if}

          <!-- Solution -->
          {#if !isPlaceholder(data.project.solution)}
            <div use:reveal>
              <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">SOLUTION</h2>
              <hr class="hairline mb-[var(--spacing-24)]" />
              <div>
                <p class="type-body-sm text-graphite" style="line-height: 1.6;">{data.project.solution}</p>
              </div>
            </div>
          {/if}

          <!-- Core Features -->
          {#if data.project.features.length > 0 && !isPlaceholder(data.project.features[0])}
            <div use:reveal>
              <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">CORE FEATURES</h2>
              <hr class="hairline mb-[var(--spacing-24)]" />
              <div>
                <ul class="space-y-[var(--spacing-12)] pl-[20px]">
                  {#each data.project.features as feature}
                    {#if !isPlaceholder(feature)}
                      <li class="flex items-start gap-[var(--spacing-12)] type-body-sm text-graphite" style="line-height: 1.6;">
                        <span class="w-[8px] h-[8px] bg-ember-orange mt-[8px] flex-shrink-0" aria-hidden="true"></span>
                        {feature}
                      </li>
                    {/if}
                  {/each}
                </ul>
              </div>
            </div>
          {/if}

          <!-- Challenges -->
          {#if data.project.challenges && data.project.challenges.length > 0}
            <div use:reveal>
              <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">TECHNICAL CHALLENGES</h2>
              <hr class="hairline mb-[var(--spacing-24)]" />
              <div>
                <ul class="space-y-[var(--spacing-12)] pl-[20px]">
                  {#each data.project.challenges as challenge}
                    <li class="flex items-start gap-[var(--spacing-12)] type-body-sm text-graphite" style="line-height: 1.6;">
                      <span class="w-[8px] h-[8px] bg-stone mt-[8px] flex-shrink-0" aria-hidden="true"></span>
                      {challenge}
                    </li>
                  {/each}
                </ul>
              </div>
            </div>
          {/if}

          <!-- Outcomes -->
          {#if data.project.outcomes && data.project.outcomes.length > 0}
            <div use:reveal>
              <h2 class="type-heading text-onyx mb-[var(--spacing-24)]">RESULTS</h2>
              <hr class="hairline mb-[var(--spacing-24)]" />
              <div>
                <ul class="space-y-[var(--spacing-12)] pl-[20px]">
                  {#each data.project.outcomes as outcome}
                    <li class="flex items-start gap-[var(--spacing-12)] type-body-sm text-graphite" style="line-height: 1.6;">
                      <span class="w-[8px] h-[8px] bg-ember-orange mt-[8px] flex-shrink-0" aria-hidden="true"></span>
                      {outcome}
                    </li>
                  {/each}
                </ul>
              </div>
            </div>
          {/if}
        </div>

        <!-- Sidebar (1 col) -->
        <div class="space-y-[var(--spacing-60)]">
          <!-- Role & Contributions -->
          <div use:reveal>
            <h3 class="type-micro-bold text-stone mb-[var(--spacing-12)] tracking-[0.2em]">
              ROLE & CONTRIBUTION
            </h3>
            <hr class="hairline mb-[var(--spacing-12)]" />
            <div class="space-y-[var(--spacing-6)]">
              {#each data.project.contributions as contribution}
                {#if !isPlaceholder(contribution)}
                  <p class="type-caption text-graphite leading-relaxed">{contribution}</p>
                {/if}
              {/each}
            </div>
          </div>

          <!-- Technologies -->
          {#if data.project.technologies.length > 0}
            <div use:reveal>
              <h3 class="type-micro-bold text-stone mb-[var(--spacing-12)] tracking-[0.2em]">
                TECHNOLOGY STACK
              </h3>
              <hr class="hairline mb-[var(--spacing-12)]" />
              <div class="flex flex-wrap gap-[var(--spacing-6)]">
                {#each data.project.technologies as tech}
                  <span class="type-micro bg-onyx text-fog px-[var(--spacing-18)] py-[var(--spacing-6)]">
                    {tech}
                  </span>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Links -->
          <div class="space-y-[var(--spacing-12)]" use:reveal>
            {#if data.project.repositoryUrl}
              <a
                href={data.project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-[var(--spacing-12)] type-caption text-onyx hover:text-ember-orange transition-colors border-t border-silver-mist pt-[var(--spacing-12)]"
              >
                VIEW SOURCE →
              </a>
            {/if}
            {#if data.project.liveUrl}
              <a
                href={data.project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-[var(--spacing-12)] type-caption text-onyx hover:text-ember-orange transition-colors border-t border-silver-mist pt-[var(--spacing-12)]"
              >
                VISIT WEBSITE →
              </a>
            {/if}
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========== GALLERY ========== -->
  {#if data.project.gallery && data.project.gallery.length > 0}
    <section class="py-[var(--spacing-96)] md:py-[var(--spacing-120)] px-[var(--spacing-24)]" style="background-color: var(--surface-section-wash);">
      <div class="max-w-[var(--page-max-width)] mx-auto">
        <h2 class="type-heading text-onyx mb-[var(--spacing-48)]" use:reveal>GALLERY</h2>
        <div class="grid md:grid-cols-2 gap-[var(--spacing-12)]">
          {#each data.project.gallery as image, i}
            <div class="aspect-video bg-graphite overflow-hidden" use:reveal={{ delay: i * 100 }} style="border-radius: var(--radius-cards);">
              <img
                src={image.src}
                alt={image.alt}
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          {/each}
        </div>
      </div>
    </section>
  {/if}

  <!-- ========== NEXT/PREV NAVIGATION ========== -->
  <section class="py-[var(--spacing-96)] md:py-[var(--spacing-120)] px-[var(--spacing-24)] border-t border-silver-mist/10" style="background-color: var(--surface-dark-hero);">
    <div class="max-w-[var(--page-max-width)] mx-auto">
      <div class="grid md:grid-cols-2 gap-[var(--spacing-24)]" use:reveal>
        {#if data.prevProject}
          <a
            href="/projects/{data.prevProject.slug}"
            class="group border border-silver-mist/10 p-[var(--spacing-48)] hover:border-silver-mist/30 transition-colors"
            style="border-radius: var(--radius-cards);"
          >
            <span class="type-micro text-stone block mb-[var(--spacing-12)] tracking-[0.2em]">
              ← PREVIOUS PROJECT
            </span>
            <span class="type-heading-sm text-fog group-hover:text-ember-orange transition-colors">
              {data.prevProject.title}
            </span>
          </a>
        {/if}
        {#if data.nextProject}
          <a
            href="/projects/{data.nextProject.slug}"
            class="group border border-silver-mist/10 p-[var(--spacing-48)] hover:border-silver-mist/30 transition-colors text-right"
            style="border-radius: var(--radius-cards);"
          >
            <span class="type-micro text-stone block mb-[var(--spacing-12)] tracking-[0.2em]">
              NEXT PROJECT →
            </span>
            <span class="type-heading-sm text-fog group-hover:text-ember-orange transition-colors">
              {data.nextProject.title}
            </span>
          </a>
        {/if}
      </div>
    </div>
  </section>
</article>

<SiteFooter />
