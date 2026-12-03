<script>
	import '#lib/styles/theme.css';
	import '#lib/styles/global.css';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';

	let { children } = $props();
</script>

<div class="app">
	<SiteHeader />

	<main>
		{@render children()}
	</main>

	<SiteFooter />
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: calc(100dvh - 2 * var(--page-padding));
	}

	@media print {
		/* Page top/bottom margin, repeated on every printed page (see @page in theme.css). */
		.app {
			min-height: 0;
			padding: var(--print-margin-y) 0;
			box-decoration-break: clone;
			-webkit-box-decoration-break: clone;
		}
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
</style>
