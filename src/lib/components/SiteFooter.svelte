<script>
	import { funProjects } from '#lib/data/site.js';
</script>

<footer>
	<span class="label">Fun projects</span>
	<ul>
		{#each funProjects as project}
			<li><a href={project.href}>{project.label}</a></li>
		{/each}
	</ul>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2) var(--space-6);
		width: 100%;
		max-width: var(--page-max-width);
		margin: var(--section-gap) auto 0;
		padding-top: var(--space-6);
		border-top: 1px solid var(--color-border);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.label {
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-text-faint);
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-6);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		color: var(--color-text-muted);
	}

	@media print {
		footer {
			display: none;
		}
	}
</style>
