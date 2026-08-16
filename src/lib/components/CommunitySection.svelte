<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  const communityItems = [
    {
      label: 'Base Indonesia Builder',
      description: 'Active participant in Base ecosystem development in Indonesia.'
    },
    {
      label: 'Web3 Enthusiast',
      description: 'Exploring decentralized technologies across multiple blockchain ecosystems.'
    },
    {
      label: 'Hackathon Participant',
      description: 'Competing and building products in Web3 hackathon events.'
    }
  ];
</script>

<section id="community" class="text-onyx py-[var(--spacing-120)] md:py-[160px] px-[var(--spacing-24)] relative" style="background-color: var(--surface-page-canvas);">
  <!-- Ghost Label -->
  <div class="ghost-label absolute top-[var(--spacing-48)] left-[var(--spacing-24)] md:left-[var(--spacing-48)]" aria-hidden="true">COMMUNITY</div>

  <div class="max-w-[var(--page-max-width)] mx-auto relative">
    <hr class="hairline mb-[var(--spacing-60)]" use:reveal />

    <h2 class="type-heading text-onyx mb-[var(--spacing-96)]" use:reveal={{ delay: 100 }}>
      COMMUNITY
    </h2>

    <div class="grid md:grid-cols-3 gap-[var(--spacing-48)]">
      {#each communityItems as item, i}
        <div use:reveal={{ delay: 150 + i * 100 }}>
          <hr class="hairline mb-[var(--spacing-24)]" />
          <div class="flex items-center gap-[var(--spacing-12)] mb-[var(--spacing-18)]">
            <span class="w-[10px] h-[10px] rounded-full bg-ember-orange status-dot-pulse" aria-hidden="true"></span>
            <h3 class="type-caption-bold text-onyx tracking-[0.15em]">
              {item.label}
            </h3>
          </div>
          <p class="type-body-sm text-graphite" style="line-height: 1.5;">
            {item.description}
          </p>
        </div>
      {/each}
    </div>
  </div>
</section>
