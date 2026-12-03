<script>
  import Tags from './Tags.svelte';

  let { project } = $props();
  const meta = $derived([project.company, project.client, project.name].filter(Boolean));
</script>

<article>
  <p class="period">{project.period}</p>

  <div class="body">
    <h3>{project.title}</h3>
    <p class="meta">{meta.join(' · ')}</p>
    <p>{project.description}</p>
    <p>{project.activities}</p>
    <Tags items={project.technologies} />
  </div>
</article>

<style>
  article {
    display: grid;
    grid-template-columns: var(--period-width) minmax(0, 1fr);
    break-inside: avoid;
  }

  .period {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-faint);
    padding-top: 0.2rem;
  }

  .body {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  .body > p {
    font-size: var(--text-sm);
  }

  h3 {
    margin: 0;
    font-size: var(--text-base);
    font-weight: var(--weight-semibold);
    line-height: 1.4;
  }

  .meta {
    margin-top: calc(-1 * var(--space-1));
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-faint);
  }

  /* Narrow screens: put the dates above the project instead of beside it. */
  @media screen and (max-width: 750px) {
    article {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
