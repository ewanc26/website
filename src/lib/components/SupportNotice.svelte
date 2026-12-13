<!-- A small corner card, not a modal. The site is privacy-minimal: the only thing it stores is one local flag. -->
<script lang="ts">
  import { onMount } from "svelte";
  import { checkSupportOnVisit, turnOffSupport } from "#lib/support-notice.js";

  let visible = $state(false);

  onMount(() => {
    visible = checkSupportOnVisit(localStorage);
  });

  function dismiss() {
    visible = false;
  }

  function dontShowAgain() {
    turnOffSupport(localStorage);
    visible = false;
  }
</script>

{#if visible}
  <aside class="support-card" aria-label="Support this site">
    <p>
      This site is free and open source. If it's useful to you, the support links are in the README under Support.
    </p>
    <div class="actions">
      <button type="button" onclick={dontShowAgain}>Don't show again</button>
      <button type="button" onclick={dismiss}>Dismiss</button>
    </div>
  </aside>
{/if}

<style>
  .support-card {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 40;
    max-width: 20rem;
    padding: 0.9rem 1rem;
    border: 1px solid var(--line, currentColor);
    border-radius: 0.5rem;
    background: var(--paper, #fff);
    color: var(--ink, #111);
    font-size: 0.875rem;
    box-shadow: 0 6px 20px rgb(0 0 0 / 0.14);
  }
  p {
    margin: 0 0 0.6rem;
  }
  .actions {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
  }
  button {
    font: inherit;
    min-height: 44px;
    padding: 0 0.7rem;
    background: none;
    border: 1px solid currentColor;
    border-radius: 0.35rem;
    color: inherit;
    cursor: pointer;
  }
</style>
