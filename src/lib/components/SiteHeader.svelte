<script>
	import { page } from '$app/state';
	import { nav } from '#lib/data/site.js';
	import logo from '#lib/images/dnlk.svg';
</script>

<header>
	<a class="logo" href="/" aria-label="Home">
		<img src={logo} alt="DNLK" />
	</a>

	<nav>
		<ul>
			{#each nav as link}
				<li>
					<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>

<style>
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		max-width: var(--page-max-width);
		margin: 0 auto var(--section-gap);
	}

	.logo {
		display: flex;
	}

	.logo img {
		height: 1.75rem;
	}

	ul {
		display: flex;
		gap: var(--space-6);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	nav a {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: var(--weight-medium);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--color-text-faint);
	}

	nav a:hover {
		color: var(--color-accent);
	}

	nav a[aria-current='page'] {
		color: var(--color-text);
	}

	@media print {
		header {
			display: none;
		}
	}
</style>
