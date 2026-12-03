<script>
  // Items are names, or { name, core: true } for an accented tag.
  /** @type {{ items: Array<string | { name: string, core?: boolean }> }} */
  let { items } = $props();
  const tags = $derived(items.map((item) => (typeof item === 'string' ? { name: item } : item)));
</script>

<ul>
  {#each tags as tag}
    <li class:core={tag.core}>{tag.name}</li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding: 0.125rem var(--space-2);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
  }

  .core {
    border-color: var(--color-accent-soft);
    color: var(--color-text);
  }
</style>
