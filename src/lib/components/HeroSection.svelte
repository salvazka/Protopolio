<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  const roles = [
    'Full-Stack Web2 / Web3 Developer',
    'AI Automation Builder',
    'Hardware Technician',
    'Independent Software Engineer',
    'Always Building Something New'
  ];

  let currentRole = $state(0);
  let tickerVisible = $state(true);

  $effect(() => {
    const interval = setInterval(() => {
      tickerVisible = false;
      setTimeout(() => {
        currentRole = (currentRole + 1) % roles.length;
        tickerVisible = true;
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  });

  function scrollToWork() {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section
  id="hero"
  class="relative min-h-[85vh] lg:min-h-screen flex flex-col justify-center px-[var(--spacing-24)] pt-[var(--spacing-72)]"
  style="background-color: var(--surface-dark-hero);"
>
  <div class="max-w-[var(--page-max-width)] mx-auto w-full">
    <!-- Status label -->
    <div class="flex items-center gap-[var(--spacing-12)] mb-[var(--spacing-48)]" use:reveal={{ delay: 0 }}>
      <span class="w-[10px] h-[10px] rounded-full bg-ember-orange status-dot-pulse inline-block" aria-hidden="true"></span>
      <span class="type-micro text-ash tracking-[0.2em]">
        Independent Builder
      </span>
    </div>

    <!-- Name — Monument scale display type (adjusted) -->
    <h1 class="hero-name-display text-gradient-display mb-[var(--spacing-24)]" use:reveal={{ delay: 100 }}>
      SANDY<br />RAMADHAN
    </h1>

    <!-- Primary Role — Adjusted scale -->
    <p
      class="hero-role-display text-silver-mist/80 mb-[var(--spacing-48)]"
      use:reveal={{ delay: 200 }}
    >
      INDEPENDENT SOFTWARE ENGINEER
    </p>

    <!-- Supporting Line — Body (21px Die Grotesk B) -->
    <p
      class="type-body text-ash max-w-2xl mb-[var(--spacing-60)]"
      style="line-height: 1.4;"
      use:reveal={{ delay: 300 }}
    >
      Building real-world software across Web2, Web3, AI automation, and hardware engineering.
    </p>

    <!-- Role Ticker -->
    <div class="mb-[var(--spacing-96)]" use:reveal={{ delay: 400 }}>
      <div class="type-micro text-stone tracking-[0.15em] border-l-2 border-ember-orange pl-[var(--spacing-18)] h-[var(--spacing-24)] flex items-center overflow-hidden">
        <span
          class="transition-all duration-300"
          style="opacity: {tickerVisible ? 1 : 0}; transform: translateY({tickerVisible ? '0' : '-8px'});"
          aria-live="polite"
        >
          {roles[currentRole]}
        </span>
      </div>
    </div>
  </div>

  <!-- Scroll Cue -->
  <div class="absolute bottom-[var(--spacing-48)] left-1/2 -translate-x-1/2 flex flex-col items-center gap-[var(--spacing-12)]" use:reveal={{ delay: 600 }}>
    <button
      onclick={scrollToWork}
      class="type-micro text-stone hover:text-ember-orange transition-colors cursor-pointer bg-transparent border-none tracking-[0.2em]"
      aria-label="Scroll to selected work"
    >
      SCROLL
    </button>
    <div class="w-px h-[var(--spacing-48)] bg-gradient-to-b from-stone to-transparent" aria-hidden="true"></div>
  </div>
</section>
