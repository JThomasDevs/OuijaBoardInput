<script lang="ts">
	import OuijaInput from '../src/OuijaInput.svelte';

	let value = $state('');
	let lastSubmitted = $state('');

	type SelectDetail = { label: string; kind: 'letter' | 'number' | 'word' };

	function backspace(): void {
		value = value.slice(0, -1);
	}

	function clear(): void {
		value = '';
	}

	function submit(): void {
		lastSubmitted = value.trim();
	}

	function handleSelect(detail: SelectDetail): void {
		if (detail.kind !== 'word') {
			return;
		}

		if (detail.label === 'NO') {
			backspace();
			return;
		}

		if (detail.label === 'GOOD BYE') {
			clear();
			return;
		}

		if (detail.label === 'YES') {
			submit();
		}
	}
</script>

<main>
	<OuijaInput bind:value boardImageSrc="/images/ouija.jpg" onSelect={handleSelect} />

	<label for="ouija-demo-input">Message</label>
	<input
		id="ouija-demo-input"
		type="text"
		bind:value
		placeholder="Use the board or type here..."
		autocomplete="off"
	/>

	<p class="submitted">Last submit: {lastSubmitted || '—'}</p>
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
		display: grid;
		gap: 0.75rem;
	}

	label {
		font-size: 0.85rem;
		color: #c8b9ac;
	}

	input {
		padding: 0.6rem 0.75rem;
		border-radius: 8px;
		border: 1px solid #5b4b44;
		background: #181312;
		color: #f2e7dc;
	}

	.submitted {
		margin: 0;
		color: #c8b9ac;
		font-size: 0.9rem;
	}
</style>
