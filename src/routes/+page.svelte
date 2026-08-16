<script lang="ts">
  import HeroSection from '$lib/components/HeroSection.svelte';
  import AboutSection from '$lib/components/AboutSection.svelte';
  import SelectedWorkSection from '$lib/components/SelectedWorkSection.svelte';
  import CapabilitiesSection from '$lib/components/CapabilitiesSection.svelte';
  import TechStackSection from '$lib/components/TechStackSection.svelte';
  import CommunitySection from '$lib/components/CommunitySection.svelte';
  import ConnectSection from '$lib/components/ConnectSection.svelte';
  import SiteFooter from '$lib/components/SiteFooter.svelte';
</script>

<svelte:head>
  <title>Sandy Ramadhan — Independent Software Engineer</title>
  <meta name="description" content="Independent software engineer building practical products across Web2, Web3, AI automation, and hardware systems." />
  <meta property="og:title" content="Sandy Ramadhan — Independent Software Engineer" />
  <meta property="og:description" content="Independent software engineer building practical products across Web2, Web3, AI automation, and hardware systems." />
  <meta property="og:type" content="website" />
</svelte:head>

<main>
  <HeroSection />
  <AboutSection />
  <SelectedWorkSection />
  <CapabilitiesSection />
  <TechStackSection />
  <CommunitySection />
  <ConnectSection />
</main>
<SiteFooter />
