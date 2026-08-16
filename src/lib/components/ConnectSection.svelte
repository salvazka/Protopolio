<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
</script>

<section id="connect" class="py-[var(--spacing-120)] md:py-[160px] px-[var(--spacing-24)] relative" style="background-color: var(--surface-dark-hero);">
  <!-- Ghost Label -->
  <div class="ghost-label ghost-label-dark absolute top-[var(--spacing-48)] right-[var(--spacing-24)] md:right-[var(--spacing-48)] text-right" aria-hidden="true">CONNECT</div>

  <div class="max-w-[var(--page-max-width)] mx-auto relative text-center">
    <hr class="hairline hairline-dark mb-[var(--spacing-96)]" use:reveal />

    <h2
      class="type-heading-lg text-fog mb-[var(--spacing-48)]"
      use:reveal={{ delay: 100 }}
    >
      LET'S BUILD<br />SOMETHING USEFUL
    </h2>

    <p
      class="type-body text-ash max-w-2xl mx-auto mb-[var(--spacing-72)]"
      style="line-height: 1.4;"
      use:reveal={{ delay: 200 }}
    >
      Open to technical collaboration, open-source contributions, and interesting
      projects across Web2, Web3, AI automation, and hardware engineering.
    </p>

    <div use:reveal={{ delay: 300 }}>
      <a
        href="https://github.com/salvazka"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-[var(--spacing-12)] type-caption text-onyx bg-fog hover:bg-ember-orange hover:text-pure-white transition-all duration-300 px-[var(--spacing-48)] py-[var(--spacing-24)]"
        style="border-radius: var(--radius-buttons);"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
        OPEN GITHUB
      </a>
    </div>
  </div>
</section>
