<script>
  import { profile, experience, projects, education, skills, contacts } from '#lib/data/cv.js';

  import Header from '#lib/components/ResumeHeader.svelte';
  import Section from '#lib/components/Section.svelte';
  import TimelineItem from '#lib/components/TimelineItem.svelte';
  import ProjectItem from '#lib/components/ProjectItem.svelte';
  import Tags from '#lib/components/Tags.svelte';

  // How many projects show before the "earlier projects" toggle. Print always shows all.
  const VISIBLE_PROJECTS = 4;
  const hiddenCount = projects.length - VISIBLE_PROJECTS;

  let showAllProjects = $state(false);
</script>

<svelte:head>
  <title>Resume - Taras Danyliuk</title>
</svelte:head>

<div class="layout">
  <Header {profile} {contacts} />
  <img class="photo" src={profile.photo} alt={profile.name} />

  <div class="experience">
    <Section title="Experience">
      {#each experience as job}
        <TimelineItem period={job.period} title={job.company} subtitle={job.role} />
      {/each}
    </Section>
  </div>

  <!-- Its own grid area so print can give it the full page width. -->
  <div class="project-list">
    <Section title="Projects">
      <div class="projects">
        {#each projects as project, i}
          <div class:collapsed={!showAllProjects && i >= VISIBLE_PROJECTS}>
            <ProjectItem {project} />
          </div>
        {/each}
      </div>

      {#if hiddenCount > 0}
        <button class="toggle" onclick={() => (showAllProjects = !showAllProjects)}>
          {showAllProjects ? 'Show fewer projects' : `Show ${hiddenCount} earlier projects`}
        </button>
      {/if}
    </Section>
  </div>

  <aside>
    <Section title="Skills">
      {#each skills as { group, items }}
        <div class="skill-group">
          <p class="skill-group-name">{group}</p>
          <Tags {items} />
        </div>
      {/each}
      <p class="legend"><span class="swatch"></span> Core stack</p>
    </Section>

    <Section title="Education">
      {#each education as degree}
        <TimelineItem stacked period={degree.period} title={degree.degree} subtitle={degree.institution} />
      {/each}
    </Section>
  </aside>
</div>

<style>
  .layout {
    display: grid;
    grid-template-columns: var(--main-column) var(--side-column);
    grid-template-areas:
      'header     photo'
      'experience aside'
      'projects   aside';
    column-gap: var(--column-gap);
    max-width: var(--page-max-width);
    margin: 0 auto;
  }

  .layout > :global(header) {
    grid-area: header;
    align-self: end;
  }

  .experience {
    grid-area: experience;
  }

  .project-list {
    grid-area: projects;
  }

  aside {
    grid-area: aside;
  }

  .photo {
    grid-area: photo;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    object-position: 85% center;
    border-radius: var(--radius);
  }

  .projects {
    display: flex;
    flex-direction: column;
    gap: var(--space-8);
  }

  .collapsed {
    display: none;
  }

  .toggle {
    margin: var(--space-8) 0 0 var(--period-width);
    padding: var(--space-2) var(--space-4);
    background: none;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-muted);
    cursor: pointer;
    transition: color var(--transition), border-color var(--transition);
  }

  .toggle:hover {
    color: var(--color-accent);
    border-color: var(--color-accent);
  }

  .skill-group + .skill-group {
    margin-top: var(--space-6);
  }

  .skill-group-name {
    margin-bottom: var(--space-2);
    font-size: var(--text-sm);
    font-weight: var(--weight-medium);
    color: var(--color-text);
  }

  .legend {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-top: var(--space-6);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-text-faint);
  }

  .swatch {
    width: 10px;
    height: 10px;
    border: 1px solid var(--color-accent-soft);
    border-radius: 2px;
  }

  @media screen and (max-width: 750px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
      grid-template-areas:
        'photo'
        'header'
        'experience'
        'projects'
        'aside';
    }

    .photo {
      width: var(--photo-size-mobile);
      margin-bottom: var(--space-6);
    }

    .toggle {
      margin-left: 0;
    }
  }

  @media print {
    /* Experience beside skills and education, then projects across the full width. */
    .layout {
      grid-template-areas:
        'header     photo'
        'experience aside'
        'projects   projects';
    }

    .photo {
      width: var(--photo-size-print);
      justify-self: end;
    }

    /* Stretch the experience timeline to the height of the skills column beside it. */
    .experience {
      display: flex;
      flex-direction: column;
    }

    .experience > :global(section) {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .experience :global(.item) {
      flex: 1;
    }

    .experience :global(.item:last-child) {
      flex: 0 0 auto;
    }

    .experience :global(h3) {
      font-size: 1.25rem;
    }

    .experience :global(.body p),
    .experience :global(.period) {
      font-size: var(--text-base);
    }

    .skill-group {
      break-inside: avoid;
    }

    .collapsed {
      display: block;
    }

    .toggle {
      display: none;
    }
  }
</style>
