<!--
  Webring navigation: previous, the ring itself, random, next.
  Sits between the page content and the colophon, set as cut chips
  in the game-HUD type, like the rest of the small print.
-->
<nav
  class="webring"
  lang="en"
  aria-label="Webring: Websites powered by ATproto"
>
  <a
    href="https://webring.space/go/did:plc:pbjvqaziagcyv2vqodldn5op/3n4wy57qzgp25/prev?from=https%3A%2F%2Fewancroft.uk%2F"
  >
    ← Previous
  </a>
  <a href="https://webring.space/ring/felixs.dev/3n4wy57qzgp25">
    Websites powered by ATproto
  </a>
  <a
    href="https://webring.space/go/did:plc:pbjvqaziagcyv2vqodldn5op/3n4wy57qzgp25/random?from=https%3A%2F%2Fewancroft.uk%2F"
  >
    Random
  </a>
  <a
    href="https://webring.space/go/did:plc:pbjvqaziagcyv2vqodldn5op/3n4wy57qzgp25/next?from=https%3A%2F%2Fewancroft.uk%2F"
  >
    Next →
  </a>
</nav>

<style>
  .webring {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: var(--space-xs) var(--space-sm);
    padding: var(--space-md) var(--space-md);
    border-top: 2px dashed var(--ink);
    font-family: var(--font-pixel);
    font-size: var(--text-xs);
  }
  .webring a {
    display: inline-flex;
    align-items: center;
    min-height: 2rem;
    padding: 0.3em 0.6em;
    border: 2px solid var(--ink);
    color: var(--ink);
    text-decoration: none;
    line-height: 1.4;
  }
  .webring a:hover {
    background: var(--riso-b);
    color: var(--on-ink);
  }
</style>
