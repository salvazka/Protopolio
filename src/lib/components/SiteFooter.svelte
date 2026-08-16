<script lang="ts">
  const year = new Date().getFullYear();
</script>

<footer class="py-[var(--spacing-72)] md:py-[var(--spacing-96)] px-[var(--spacing-24)] border-t border-silver-mist/10" style="background-color: var(--color-graphite);">
  <div class="max-w-[var(--page-max-width)] mx-auto">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-[var(--spacing-48)]">
      <!-- Left -->
      <div>
        <p class="type-heading-sm text-fog mb-[var(--spacing-6)]">SANDY RAMADHAN</p>
        <p class="type-micro text-stone tracking-[0.2em]">
          Independent Software Engineer
        </p>
      </div>

      <!-- Right -->
      <div class="flex flex-col items-start md:items-end gap-[var(--spacing-12)]">
        <a
          href="https://github.com/salvazka"
          target="_blank"
          rel="noopener noreferrer"
          class="type-caption text-ash hover:text-ember-orange transition-colors"
        >
          GITHUB ↗
        </a>
        <p class="type-micro text-stone">
          Built with Svelte, Vite, and Tailwind CSS
        </p>
        <p class="type-micro text-stone/60">
          © {year} Sandy Ramadhan
        </p>
      </div>
    </div>
  </div>
</footer>
