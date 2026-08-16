<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  const capabilities = [
    {
      title: 'Web2 Product Development',
      items: [
        'Front-end interfaces',
        'Business dashboards',
        'CRUD and operational systems',
        'Database-backed applications',
        'Internal tools'
      ]
    },
    {
      title: 'Web3 Development',
      items: [
        'Smart-contract integration',
        'Blockchain-based application flows',
        'Multi-chain exploration',
        'Wallet-oriented user experiences'
      ]
    },
    {
      title: 'AI Automation',
      items: [
        'Workflow automation',
        'n8n-based automation',
        'Local LLM experiments',
        'OpenClaw and ZeroClaw tooling',
        'AI-assisted operational processes'
      ]
    },
    {
      title: 'Hardware and Systems',
      items: [
        'Hardware diagnostics',
        'Operating-system compatibility analysis',
        'Technical troubleshooting',
        'Software and hardware bridge concepts'
      ]
    }
  ];
</script>

<section class="text-onyx py-[var(--spacing-120)] md:py-[160px] px-[var(--spacing-24)] relative" style="background-color: var(--surface-section-wash);">
  <!-- Ghost Label -->
  <div class="ghost-label absolute top-[var(--spacing-48)] left-[var(--spacing-24)] md:left-[var(--spacing-48)]" aria-hidden="true">CAPABILITIES</div>

  <div class="max-w-[var(--page-max-width)] mx-auto relative">
    <hr class="hairline mb-[var(--spacing-60)]" use:reveal />

    <h2 class="type-heading text-onyx mb-[var(--spacing-96)]" use:reveal={{ delay: 100 }}>
      CAPABILITIES
    </h2>

    <div class="grid md:grid-cols-2 gap-[var(--spacing-48)] md:gap-[var(--spacing-72)]">
      {#each capabilities as cap, i}
        <div use:reveal={{ delay: 150 + i * 100 }}>
          <hr class="hairline mb-[var(--spacing-24)]" />
          <div class="flex items-center gap-[var(--spacing-12)] mb-[var(--spacing-24)]">
            <span class="w-[8px] h-[8px] bg-ember-orange" aria-hidden="true"></span>
            <h3 class="type-caption-bold text-onyx tracking-[0.15em]">
              {cap.title}
            </h3>
          </div>
          <ul class="space-y-[var(--spacing-12)] pl-[20px]">
            {#each cap.items as item}
              <li class="type-body-sm text-graphite flex items-start gap-[var(--spacing-12)]" style="line-height: 1.5;">
                <span class="w-[4px] h-[4px] bg-stone mt-[7px] flex-shrink-0" aria-hidden="true"></span>
                {item}
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>
