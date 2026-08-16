<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  const stackGroups = [
    {
      label: 'FRONT END',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Svelte', 'Vite']
    },
    {
      label: 'DATA & BACKEND',
      items: ['Supabase', 'PostgreSQL']
    },
    {
      label: 'SMART CONTRACTS & SYSTEMS',
      items: ['Solidity', 'Rust', 'Move']
    },
    {
      label: 'BLOCKCHAIN ECOSYSTEMS',
      items: ['Base', 'Solana', 'IOTA', 'Stellar', 'Avalanche']
    },
    {
      label: 'AI & AUTOMATION',
      items: ['OpenClaw', 'ZeroClaw', 'n8n', 'Local LLM']
    }
  ];
</script>

<section id="stack" class="py-[var(--spacing-120)] md:py-[160px] px-[var(--spacing-24)] relative" style="background-color: var(--surface-dark-hero);">
  <!-- Ghost Label -->
  <div class="ghost-label ghost-label-dark absolute top-[var(--spacing-48)] right-[var(--spacing-24)] md:right-[var(--spacing-48)] text-right" aria-hidden="true">STACK</div>

  <div class="max-w-[var(--page-max-width)] mx-auto relative">
    <hr class="hairline hairline-dark mb-[var(--spacing-60)]" use:reveal />

    <h2 class="type-heading text-fog mb-[var(--spacing-96)]" use:reveal={{ delay: 100 }}>
      TECH<br />STACK
    </h2>

    <div class="space-y-[var(--spacing-60)]">
      {#each stackGroups as group, i}
        <div use:reveal={{ delay: 150 + i * 80 }}>
          <hr class="hairline hairline-dark mb-[var(--spacing-24)]" />
          <h3 class="type-micro-bold text-stone tracking-[0.2em] mb-[var(--spacing-24)]">
            {group.label}
          </h3>
          <div class="flex flex-wrap gap-[var(--spacing-6)]">
            {#each group.items as item}
              <span class="type-micro bg-graphite text-fog px-[var(--spacing-18)] py-[var(--spacing-6)] border border-silver-mist/10">
                {item}
              </span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
