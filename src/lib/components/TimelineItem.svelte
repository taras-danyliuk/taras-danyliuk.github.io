<script>
  /**
   * One dated entry on a vertical timeline: a job or a degree.
   * Entries still running ("... - Present") get an accent marker.
   * `stacked` puts the dates above the title, for narrow columns.
   */
  let { period, title, subtitle, stacked = false } = $props();
  const current = $derived(period.includes('Present'));
</script>

<div class="item" class:stacked>
  {#if !stacked}
    <p class="period">{period}</p>
  {/if}

  <div class="body" class:current>
    {#if stacked}
      <p class="period">{period}</p>
    {/if}
    <h3>{title}</h3>
    <p>{subtitle}</p>
  </div>
</div>

<style>
  .item {
    display: grid;
    grid-template-columns: var(--period-width) minmax(0, 1fr);
    break-inside: avoid;
  }

  /* Indent so the timeline marker isn't clipped at the column edge. */
  .stacked {
    grid-template-columns: minmax(0, 1fr);
    margin-left: 4px;
  }

  .period {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-faint);
    padding-top: 0.2rem;
  }

  .stacked .period {
    padding-top: 0;
  }

  .body {
    position: relative;
    padding: 0 0 var(--space-6) var(--space-6);
    border-left: 1px solid var(--color-border);
  }

  .item:last-child .body {
    padding-bottom: 0;
  }

  /* Timeline marker */
  .body::before {
    content: '';
    position: absolute;
    left: -4px;
    top: 0.45rem;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--color-bg);
    border: 1px solid var(--color-text-faint);
  }

  .current::before {
    background-color: var(--color-accent);
    border-color: var(--color-accent);
  }

  h3 {
    margin: 0;
    font-size: var(--text-base);
    font-weight: var(--weight-semibold);
    line-height: 1.4;
  }

  p {
    font-size: var(--text-sm);
  }
</style>
