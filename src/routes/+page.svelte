<script>
	import { contacts } from '#lib/data/cv.js';
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>Taras Danyliuk</title>
</svelte:head>

<section>
	<h1>
		<span class="muted">Hi! I'm</span> Taras<span class="muted">, a</span> JS developer
		<span class="muted">based in Ukraine.</span>
	</h1>

	<div class="actions">
		<a class="button" href="/resume">View resume</a>

		<ul class="contacts">
			{#each contacts as contact}
				<li>
					<a
						href={contact.href}
						target={contact.href.startsWith('http') ? '_blank' : undefined}
						rel="noopener"
						aria-label={contact.label}
						title={contact.label}
					>
						<Icon name={contact.icon} size={20} />
					</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	section {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: var(--space-8);
		width: 100%;
		max-width: var(--page-max-width);
		margin: 0 auto;
	}

	h1 {
		max-width: 20ch;
		margin: 0;
		font-size: var(--home-title-size);
		font-weight: var(--weight-semibold);
		line-height: 1.15;
		letter-spacing: -0.03em;
	}

	.muted {
		color: var(--color-text-faint);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-6);
	}

	.button {
		padding: var(--space-2) var(--space-4);
		border: 1px solid var(--color-accent-soft);
		border-radius: var(--radius-sm);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		text-decoration: none;
		color: var(--color-text);
	}

	.button:hover {
		border-color: var(--color-accent);
	}

	.contacts {
		display: flex;
		gap: var(--space-4);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.contacts a {
		display: flex;
		color: var(--color-text-faint);
	}

	.contacts a:hover {
		color: var(--color-accent);
	}
</style>
