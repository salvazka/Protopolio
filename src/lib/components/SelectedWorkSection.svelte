<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { projects } from '$lib/data/projects';
  import { statusLabels } from '$lib/types/project';

  /**
   * Scroll-linked parallax reveal.
   *
   * Port of the framer-motion pattern:
   *   useScroll({ target: row, offset: ['start end', 'center start'] })
   *
   * progress 0 -> the row's top edge sits at the bottom of the viewport
   * progress 1 -> the row's centre line sits at the top of the viewport
   *
   * From that single value per row we derive a side-slide reveal:
   *   opacity   : [0, 0.7] -> [0, 1]
   *   clipPath  : [0, 0.7] -> uncovers the media from its outer edge inward
   *   translateX: [0, 0.7] -> the media slides in from the side it sits on,
   *                           the copy slides in from the opposite side
   *   translateY: [0, 1]   -> [-50px, 0] vertical drift on the copy
   *
   * Rows alternate sides, so the slide direction flips with the layout.
   */

  // Plain arrays: only read inside event callbacks, so they stay out of the reactive graph.
  const rows: (HTMLElement | null)[] = new Array(projects.length).fill(null);
  const imgs: (HTMLImageElement | null)[] = new Array(projects.length).fill(null);

  let progress = $state<number[]>(new Array(projects.length).fill(0));
  let hydrated = $state(false);
  let imageFailed = $state<boolean[]>(new Array(projects.length).fill(false));

  const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

  /** Distance the media travels sideways before settling, in px. */
  const SLIDE = 140;

  const frames = $derived(
    progress.map((p, i) => {
      const wipe = clamp01(p / 0.7);
      const left = 1 - wipe; // 1 = fully hidden, 0 = fully settled

      // Odd rows are reversed: media sits on the left, so it slides in from the left.
      const dir = i % 2 === 1 ? -1 : 1;

      return {
        opacity: wipe,
        // Uncover from the outer edge inward so the wipe follows the slide.
        clipPath:
          dir === 1
            ? `inset(0 0 0 ${left * 100}%)` // media on the right -> reveal right to left
            : `inset(0 ${left * 100}% 0 0)`, // media on the left  -> reveal left to right
        mediaX: dir * left * SLIDE,
        copyX: -dir * left * (SLIDE * 0.45),
        copyY: -50 + 50 * p
      };
    })
  );

  function measure() {
    const vh = window.innerHeight;
    progress = rows.map((el) => {
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      // Distance the row travels between the two offsets.
      const travel = vh + rect.height / 2;
      return travel <= 0 ? 1 : clamp01((vh - rect.top) / travel);
    });
  }

  /**
   * `onerror` is only attached once hydration runs. An image that already failed
   * before then would otherwise stay a broken icon, so re-check on mount.
   */
  function auditImages() {
    imgs.forEach((img, i) => {
      if (img && img.complete && img.naturalWidth === 0) imageFailed[i] = true;
    });
  }

  $effect(() => {
    auditImages();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = new Array(projects.length).fill(1);
      hydrated = true;
      return;
    }

    let frame = 0;
    const run = () => {
      frame = 0;
      measure();
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(run);
    };

    measure();
    hydrated = true;

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  });
</script>

<section
  id="work"
  class="relative overflow-hidden pt-[var(--spacing-120)] md:pt-[160px]"
  style="background-color: var(--surface-dark-hero);"
>
  <!-- Ghost Label -->
  <div
    class="ghost-label ghost-label-dark absolute top-[var(--spacing-48)] left-[var(--spacing-24)] md:left-[var(--spacing-48)]"
    aria-hidden="true"
  >
    WORK
  </div>

  <!-- ===== Section header ===== -->
  <div class="max-w-[var(--page-max-width)] mx-auto relative px-[var(--spacing-24)]">
    <hr class="hairline hairline-dark mb-[var(--spacing-60)]" use:reveal />

    <div class="flex items-end justify-between mb-[var(--spacing-48)]" use:reveal={{ delay: 100 }}>
      <h2 class="type-heading text-fog">SELECTED<br />WORK</h2>
      <span class="type-micro text-stone tracking-[0.15em] hidden md:block">
        {projects.length} PROJECTS
      </span>
    </div>

    <p
      class="type-micro text-stone tracking-[0.2em] flex items-center gap-[var(--spacing-6)] mb-[var(--spacing-24)]"
      use:reveal={{ delay: 200 }}
    >
      SCROLL <span aria-hidden="true">↓</span>
    </p>
  </div>

  <!-- ===== Parallax rows ===== -->
  <div class="max-w-[var(--page-max-width)] mx-auto px-[var(--spacing-24)]">
    {#each projects as project, i (project.slug)}
      {@const reverse = i % 2 === 1}
      {@const frame = frames[i]}
      <div
        bind:this={rows[i]}
        class="min-h-screen flex flex-col md:items-center justify-center gap-[var(--spacing-48)] md:gap-[100px] py-[var(--spacing-96)] {reverse
          ? 'md:flex-row-reverse'
          : 'md:flex-row'}"
      >
        <!-- ---------- Copy ---------- -->
        <div
          class="parallax-layer md:flex-1 md:max-w-[420px]"
          style={hydrated
            ? `transform: translate3d(${frame.copyX}px, ${frame.copyY}px, 0); opacity: ${frame.opacity};`
            : undefined}
        >
          <div class="flex items-center gap-[var(--spacing-12)] mb-[var(--spacing-18)]">
            <span class="type-micro text-ember-orange tracking-[0.2em]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span class="h-px w-[var(--spacing-48)] bg-silver-mist/20" aria-hidden="true"></span>
            <span class="type-micro text-stone tracking-[0.15em]">
              {statusLabels[project.status]}
            </span>
          </div>

          <h3 class="type-heading-sm text-pure-white mb-[var(--spacing-18)]">
            {project.title}
          </h3>

          <p
            class="parallax-layer type-body-sm text-ash/70 mb-[var(--spacing-24)]"
            style={hydrated
              ? `transform: translate3d(${frame.copyX * 0.5}px, ${frame.copyY}px, 0);`
              : undefined}
          >
            {project.summary}
          </p>

          <ul class="flex flex-wrap gap-[var(--spacing-6)] mb-[var(--spacing-24)] list-none p-0">
            {#each project.technologies.slice(0, 4) as tech}
              <li
                class="type-micro text-silver-mist/70 border border-silver-mist/15 px-[var(--spacing-12)] py-[var(--spacing-6)]"
              >
                {tech}
              </li>
            {/each}
          </ul>

          <div class="flex flex-wrap gap-[var(--spacing-18)]">
            {#if project.liveUrl}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="type-caption text-ember-orange hover:text-pure-white transition-colors duration-300"
              >
                LIVE DEMO ↗
              </a>
            {/if}
            <a
              href="/projects/{project.slug}"
              class="type-caption text-stone hover:text-pure-white transition-colors duration-300"
            >
              CASE STUDY ↗
            </a>
            {#if project.repositoryUrl}
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="type-caption text-stone hover:text-pure-white transition-colors duration-300"
              >
                SOURCE ↗
              </a>
            {/if}
          </div>
        </div>

        <!-- ---------- Media (slides in from the side + edge wipe) ---------- -->
        <a
          href={project.liveUrl ?? `/projects/${project.slug}`}
          target={project.liveUrl ? '_blank' : undefined}
          rel={project.liveUrl ? 'noopener noreferrer' : undefined}
          class="parallax-media group block relative w-full md:flex-1 md:max-w-[620px] overflow-hidden bg-graphite border border-silver-mist/10"
          style={hydrated
            ? `opacity: ${frame.opacity}; clip-path: ${frame.clipPath}; -webkit-clip-path: ${frame.clipPath}; transform: translate3d(${frame.mediaX}px, 0, 0);`
            : undefined}
          aria-label="{project.title} — open {project.liveUrl ? 'live demo' : 'case study'}"
        >
          {#if imageFailed[i]}
            <!--
              Placeholder shown until a screenshot exists at project.preview.src.
              Drop your image at: static{project.preview.src}
            -->
            <div
              class="aspect-video flex flex-col items-center justify-center text-center px-[var(--spacing-24)] bg-graphite"
            >
              <span class="type-heading-lg text-stone/25 leading-none">{project.title[0]}</span>
              <span class="type-micro text-stone mt-[var(--spacing-12)] tracking-[0.2em]">
                SCREENSHOT PENDING
              </span>
              <span class="type-micro text-stone/60 mt-[var(--spacing-6)] normal-case">
                static{project.preview.src}
              </span>
            </div>
          {:else}
            <img
              bind:this={imgs[i]}
              src={project.preview.src}
              alt={project.preview.alt}
              width={project.preview.width}
              height={project.preview.height}
              loading="lazy"
              decoding="async"
              class="block w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
              style="transition-timing-function: var(--ease-enter);"
              onerror={() => {
                imageFailed[i] = true;
              }}
            />
          {/if}
        </a>
      </div>
    {/each}
  </div>
</section>

<style>
  .parallax-layer,
  .parallax-media {
    will-change: transform, opacity, clip-path;
  }

  @media (prefers-reduced-motion: reduce) {
    .parallax-layer,
    .parallax-media {
      will-change: auto;
      transform: none !important;
      opacity: 1 !important;
      clip-path: none !important;
      -webkit-clip-path: none !important;
    }
  }
</style>
