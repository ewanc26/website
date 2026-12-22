<script lang="ts">
  import "../styles/riso.css";
  import { onNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import { ME_LINKS } from "#lib/config.js";
  import { pulseAmbiance } from "#lib/stores/ambiance.js";
  import { extraBacklinkTargets } from "#lib/stores/backlinkTargets.js";
  import Header from "#lib/components/Header.svelte";
  import NavProgress from "#lib/components/NavProgress.svelte";
  import Colophon from "#lib/components/Colophon.svelte";
  import WebringNav from "#lib/components/WebringNav.svelte";
  import BacklinkAvatars from "#lib/components/BacklinkAvatars.svelte";
  import SeasonalThemeUpdater from "#lib/components/SeasonalThemeUpdater.svelte";
  import AmbianceEngine from "#lib/components/AmbianceEngine.svelte";
  import WolfPawTrail from "#lib/components/WolfPawTrail.svelte";
  import MondayEgg from "#lib/components/ostara-eggs/MondayEgg.svelte";
  import IdleEgg from "#lib/components/ostara-eggs/IdleEgg.svelte";
  import ThreeToast from "#lib/components/ostara-eggs/ThreeToast.svelte";
  import BlogArchiveEggs from "#lib/components/ostara-eggs/BlogArchiveEggs.svelte";
  import HeritageEggs from "#lib/components/ostara-eggs/HeritageEggs.svelte";
  import SupportNotice from "#lib/components/SupportNotice.svelte";

  let { data, children } = $props();

  const backlinks = $derived([`https://ewancroft.uk${page.url.pathname}`, ...$extraBacklinkTargets]);

  // Page turns: once the next page has loaded, the old one fades out and the
  // new one arrives. Opacity only, with no snapshot of the page, which is what
  // stuttered in Safari when this was a view transition.
  const FADE_MS = 120;
  let leaving = $state(false);
  let turn = 0;

  onNavigate((navigation) => {
    const mine = ++turn;
    leaving = false;
    const samePage = navigation.from?.url.pathname === navigation.to?.url.pathname;
    // Back and forward should feel immediate.
    if (samePage || navigation.willUnload || navigation.type === "popstate") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    leaving = true;
    const done = () => {
      if (mine === turn) leaving = false;
    };
    navigation.complete.then(done, done);
    return new Promise<void>((resolve) => setTimeout(resolve, FADE_MS));
  });

  function handleClick(event: MouseEvent) {
    const el = (event.target as HTMLElement).closest<HTMLElement>("[data-copy]");
    if (!el) return;
    const label = el.dataset.label ?? el.textContent ?? "";
    el.dataset.label = label;
    navigator.clipboard
      ?.writeText(el.dataset.copy ?? "")
      .then(() => {
        el.textContent = "Copied";
        pulseAmbiance();
        setTimeout(() => (el.textContent = label), 2000);
      })
      .catch(() => {});
  }
</script>

<svelte:head>
  {@html `<style id="sabbat-dynamic-theme">${data.dynamicThemeCss}</style>`}
  <link rel="alternate" type="application/rss+xml" title="Ewan's Corner" href="/rss.xml" />
  <meta name="theme-color" content="#f1f3f3" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#0d0d14" media="(prefers-color-scheme: dark)" />
  {#each ME_LINKS as href (href)}
    <link rel="me" {href} />
  {/each}
</svelte:head>

<svelte:body onclick={handleClick} />

<!--
  Persistent widgets: no transition:persist equivalent is needed here —
  SvelteKit's root layout instance doesn't remount across client-side
  navigation, so these mount once per session, same end result as Astro's
  transition:persist achieved with an extra mechanism.
-->
<SeasonalThemeUpdater />
<AmbianceEngine />
<WolfPawTrail />
<MondayEgg />
<IdleEgg />
<ThreeToast />
<BlogArchiveEggs />
<HeritageEggs />
<SupportNotice />

<!-- Shared SVG filters, kept for .text-outline consumers. -->
<svg class="svg-defs" aria-hidden="true" focusable="false">
  <filter id="text-outline" x="-20%" y="-60%" width="140%" height="220%" color-interpolation-filters="sRGB">
    <feMorphology in="SourceGraphic" operator="dilate" radius="1.1" result="thick" />
    <feComposite in="thick" in2="SourceGraphic" operator="out" />
  </filter>
</svg>

<a class="skip-to-content" href="#main-content">Skip to content</a>
<NavProgress />
<Header almanac={data.almanac} />
<div class="shell-main" class:leaving id="main-content" tabindex="-1">
  {@render children?.()}
</div>
{#if page.status !== 404}
  <div class="wrap backlinks"><BacklinkAvatars targets={backlinks} /></div>
{/if}
<WebringNav />
<Colophon almanac={data.almanac} siteInfo={data.siteInfo} />
