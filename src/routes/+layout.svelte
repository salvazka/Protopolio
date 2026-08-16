<script lang="ts">
  import '../app.css';
  import Navigation from '$lib/components/Navigation.svelte';
  import type { Snippet } from 'svelte';

  let { children }: { children: Snippet } = $props();
  let activeSection = $state('');

  $effect(() => {
    const sections = ['about', 'work', 'stack', 'community', 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSection = entry.target.id;
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  });
</script>

<svelte:head>
  <!-- Fonts: Bebas Neue (fallback for ABC Gravity Variable display face),
       Inter (fallback for Die Grotesk B body face),
       IBM Plex Mono (exact match for technical/metadata face) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
  <!-- Map Google Fonts to design system names via @font-face aliases -->
  <style>
    @font-face {
      font-family: 'ABC Gravity Variable';
      src: local('Bebas Neue');
      font-weight: 100 900;
      font-display: swap;
    }
    @font-face {
      font-family: 'Die Grotesk B';
      src: local('Inter');
      font-weight: 100 900;
      font-display: swap;
    }
  </style>
</svelte:head>

<Navigation {activeSection} />

{@render children()}
