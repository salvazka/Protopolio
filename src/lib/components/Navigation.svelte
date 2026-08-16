<script lang="ts">
  let { activeSection = '' }: { activeSection?: string } = $props();
  let mobileOpen = $state(false);

  const navItems = [
    { label: 'ABOUT', href: '#about', prefix: '+' },
    { label: 'WORK', href: '#work', prefix: '+' },
    { label: 'STACK', href: '#stack', prefix: '+' },
    { label: 'COMMUNITY', href: '#community', prefix: '+' },
    { label: 'CONNECT', href: '#connect', prefix: '•' }
  ];

  function handleNavClick(e: MouseEvent, href: string) {
    e.preventDefault();
    mobileOpen = false;
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<nav class="fixed top-0 left-0 right-0 z-50 pointer-events-none" aria-label="Main navigation">
  <div class="max-w-[var(--page-max-width)] mx-auto px-[var(--spacing-24)] py-[var(--spacing-18)] flex justify-end items-center">
    <!-- Desktop nav -->
    <div class="hidden md:flex gap-[var(--spacing-6)] pointer-events-auto">
      {#each navItems as item}
        <a
          href={item.href}
          onclick={(e) => handleNavClick(e, item.href)}
          class="type-micro px-[var(--spacing-18)] py-[var(--spacing-12)] border transition-all duration-300 min-h-[44px] flex items-center
            {activeSection === item.label.toLowerCase()
              ? 'border-ember-orange text-ember-orange bg-ember-orange/10'
              : 'border-silver-mist/20 text-silver-mist/70 hover:border-silver-mist/50 hover:text-pure-white bg-onyx/60 backdrop-blur-sm'
            }"
          style="border-radius: var(--radius-nav);"
        >
          <span class="mr-[var(--spacing-6)] {item.prefix === '•' ? 'text-ember-orange' : ''}">{item.prefix}</span>
          {item.label}
        </a>
      {/each}
    </div>

    <!-- Mobile menu button -->
    <button
      class="md:hidden pointer-events-auto type-micro px-[var(--spacing-18)] py-[var(--spacing-12)] border border-silver-mist/20 text-silver-mist/70 bg-onyx/80 backdrop-blur-sm min-h-[44px]"
      style="border-radius: var(--radius-nav);"
      onclick={() => mobileOpen = !mobileOpen}
      aria-expanded={mobileOpen}
      aria-controls="mobile-nav"
    >
      {mobileOpen ? '✕ CLOSE' : '☰ MENU'}
    </button>
  </div>

  <!-- Mobile nav panel -->
  {#if mobileOpen}
    <div
      id="mobile-nav"
      class="md:hidden pointer-events-auto bg-onyx/95 backdrop-blur-md border-t border-silver-mist/10 px-[var(--spacing-24)] py-[var(--spacing-18)] flex flex-col gap-[var(--spacing-6)]"
    >
      {#each navItems as item}
        <a
          href={item.href}
          onclick={(e) => handleNavClick(e, item.href)}
          class="type-caption px-[var(--spacing-18)] py-[var(--spacing-18)] border transition-all duration-300 min-h-[44px] flex items-center
            {activeSection === item.label.toLowerCase()
              ? 'border-ember-orange text-ember-orange bg-ember-orange/10'
              : 'border-silver-mist/10 text-silver-mist/70 hover:text-pure-white'
            }"
        >
          <span class="mr-[var(--spacing-12)] {item.prefix === '•' ? 'text-ember-orange' : ''}">{item.prefix}</span>
          {item.label}
        </a>
      {/each}
    </div>
  {/if}
</nav>
