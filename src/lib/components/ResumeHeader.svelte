<script>
  import Icon from './Icon.svelte';

  let { profile, contacts } = $props();
</script>

<header>
  <p class="title">{profile.title}</p>
  <h1>{profile.name}</h1>
  <p class="summary">{profile.summary}</p>

  <ul class="contacts">
    {#each contacts as contact}
      <li>
        <a href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noopener">
          <Icon name={contact.icon} size={16} />
          <span>{contact.label}</span>
        </a>
      </li>
    {/each}
  </ul>
</header>

<style>
  header {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }

  .title {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    font-weight: var(--weight-medium);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-accent);
  }

  h1 {
    margin: calc(-1 * var(--space-3)) 0 0;
    font-family: var(--font-mono);
    font-size: var(--name-size);
    font-weight: var(--weight-black);
    line-height: 1.05;
    letter-spacing: -0.04em;
    text-transform: uppercase;
    overflow-wrap: anywhere;
  }

  .summary {
    max-width: 55ch;
  }

  .contacts {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2) var(--space-6);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .contacts a {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
  }

  .contacts a:hover {
    color: var(--color-accent);
  }
</style>
