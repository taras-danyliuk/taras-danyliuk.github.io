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

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
</style>
