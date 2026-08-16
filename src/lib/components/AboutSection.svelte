<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  const domains = [
    'Web2 Product Development',
    'Web3 Application Development',
    'AI Workflow Automation',
    'Hardware and System Diagnostics'
  ];

  const philosophy = [
    'Build useful systems.',
    'Learn by shipping.',
    'Connect software with real operational needs.'
  ];
</script>

<section id="about" class="text-onyx py-[var(--spacing-120)] md:py-[160px] px-[var(--spacing-24)] relative" style="background-color: var(--surface-page-canvas);">
  <!-- Ghost Label -->
  <div class="ghost-label absolute top-[var(--spacing-48)] left-[var(--spacing-24)] md:left-[var(--spacing-48)]" aria-hidden="true">ABOUT</div>

  <div class="max-w-[var(--page-max-width)] mx-auto relative">
    <hr class="hairline mb-[var(--spacing-60)]" use:reveal />

    <div class="grid md:grid-cols-2 gap-[var(--spacing-48)] md:gap-[var(--spacing-120)]">
      <!-- Biography -->
      <div use:reveal={{ delay: 100 }}>
        <h2 class="type-heading text-onyx mb-[var(--spacing-48)]">ABOUT</h2>
        <p class="type-body-sm text-graphite mb-[var(--spacing-24)]" style="line-height: 1.6;">
          Information Systems undergraduate at Gunadarma University and an independent software developer.
          I work across Web2, Web3, AI automation, and hardware engineering — building practical,
          real-world systems from concept to implementation.
        </p>
        <p class="type-body-sm text-graphite" style="line-height: 1.6;">
          I'm comfortable developing products independently. From initial architecture decisions
          to the final deployment, I focus on shipping systems that solve tangible operational problems
          rather than chasing trends.
        </p>
      </div>

      <!-- Domains & Philosophy -->
      <div>
        <!-- Domain Labels -->
        <div class="mb-[var(--spacing-60)]" use:reveal={{ delay: 200 }}>
          <h3 class="type-micro-bold text-stone tracking-[0.2em] mb-[var(--spacing-24)]">DOMAINS</h3>
          <div class="flex flex-col gap-[var(--spacing-18)]">
            {#each domains as domain}
              <div class="flex items-center gap-[var(--spacing-12)]">
                <span class="w-[6px] h-[6px] bg-ember-orange flex-shrink-0" aria-hidden="true"></span>
                <span class="type-caption text-graphite">{domain}</span>
              </div>
            {/each}
          </div>
        </div>

        <!-- Philosophy -->
        <div use:reveal={{ delay: 300 }}>
          <h3 class="type-micro-bold text-stone tracking-[0.2em] mb-[var(--spacing-24)]">PHILOSOPHY</h3>
          <hr class="hairline mb-[var(--spacing-24)]" />
          <div class="flex flex-col gap-[var(--spacing-18)]">
            {#each philosophy as item}
              <p class="type-body-sm text-graphite italic">"{item}"</p>
            {/each}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
