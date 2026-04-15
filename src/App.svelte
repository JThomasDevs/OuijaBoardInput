<script lang="ts">
	import OuijaInput from './OuijaInput.svelte';
</script>

<main>
	<OuijaInput boardImageSrc="/images/ouija.jpg" />
</main>

<style>
	:global(body) {
		margin: 0;
		font-family:
			Inter,
			system-ui,
			-apple-system,
			Segoe UI,
			Roboto,
			sans-serif;
		background: #0b0908;
		color: #f2e7dc;
	}

	main {
		max-width: 720px;
		margin: 0 auto;
		padding: 1.25rem 1rem;
	}
</style>
