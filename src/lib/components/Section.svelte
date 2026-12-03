<script>
  let { title, children } = $props();
</script>

<section>
  <h2>{title}</h2>
  {@render children()}
</section>

<style>
  section {
    margin-top: var(--section-gap);
  }

  /* Small uppercase label followed by a hairline rule. */
  h2 {
    display: flex;
    align-items: center;
    gap: var(--space-4);
    margin: 0 0 var(--space-6);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: var(--weight-medium);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-text-faint);
  }

  h2::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--color-border);
  }
</style>
