<script lang="ts">
	type GlyphTarget = { label: string; x: number; y: number };
	type WordTarget = { label: 'YES' | 'NO' | 'GOOD BYE'; x: number; y: number };
	type SelectDetail = { label: string; kind: 'letter' | 'number' | 'word' };

	type Props = {
		boardImageSrc?: string;
		boardImageAlt?: string;
		value?: string;
		showWordButtons?: boolean;
		showLetterButtons?: boolean;
		showNumberButtons?: boolean;
		onChange?: (value: string) => void;
		onSelect?: (detail: SelectDetail) => void;
	};

	let {
		boardImageSrc = '/images/ouija.jpg',
		boardImageAlt = 'Ouija board with lettered layout',
		value = $bindable(''),
		showWordButtons = true,
		showLetterButtons = true,
		showNumberButtons = true,
		onChange,
		onSelect
	}: Props = $props();

	// Preserves the board button layout from the original ARG implementation.
	const letterTargets: GlyphTarget[] = [
		{ label: 'A', x: 17.0, y: 47.0 },
		{ label: 'B', x: 22.0, y: 42.0 },
		{ label: 'C', x: 27.5, y: 37.6 },
		{ label: 'D', x: 32.6, y: 35.2 },
		{ label: 'E', x: 38.4, y: 32.6 },
		{ label: 'F', x: 44.3, y: 31.2 },
		{ label: 'G', x: 50.5, y: 31.2 },
		{ label: 'H', x: 56.8, y: 31.3 },
		{ label: 'I', x: 62.1, y: 32.6 },
		{ label: 'J', x: 66.4, y: 34.6 },
		{ label: 'K', x: 72.0, y: 37.4 },
		{ label: 'L', x: 77.4, y: 41.6 },
		{ label: 'M', x: 83.2, y: 46.3 },
		{ label: 'N', x: 17.5, y: 69.8 },
		{ label: 'O', x: 22.2, y: 62.9 },
		{ label: 'P', x: 26.8, y: 57.7 },
		{ label: 'Q', x: 32.2, y: 53.8 },
		{ label: 'R', x: 37.4, y: 50.7 },
		{ label: 'S', x: 43.2, y: 48.8 },
		{ label: 'T', x: 48.6, y: 48.0 },
		{ label: 'U', x: 54.4, y: 48.6 },
		{ label: 'V', x: 60.8, y: 49.8 },
		{ label: 'W', x: 67.0, y: 53.2 },
		{ label: 'X', x: 72.4, y: 57.7 },
		{ label: 'Y', x: 78.2, y: 62.9 },
		{ label: 'Z', x: 81.8, y: 69.0 }
	];

	const numberTargets: GlyphTarget[] = [
		{ label: '1', x: 24.9, y: 74.5 },
		{ label: '2', x: 29.5, y: 74.2 },
		{ label: '3', x: 35.1, y: 74.1 },
		{ label: '4', x: 40.2, y: 74.2 },
		{ label: '5', x: 45.8, y: 74.1 },
		{ label: '6', x: 51.0, y: 74.2 },
		{ label: '7', x: 56.1, y: 74.0 },
		{ label: '8', x: 61.2, y: 74.0 },
		{ label: '9', x: 66.6, y: 74.0 },
		{ label: '0', x: 72.2, y: 74.0 }
	];

	const wordTargets: WordTarget[] = [
		{ label: 'YES', x: 23.0, y: 16.0 },
		{ label: 'NO', x: 75.6, y: 15.6 },
		{ label: 'GOOD BYE', x: 49.6, y: 88.9 }
	];

	function updateValue(next: string): void {
		value = next;
		onChange?.(value);
	}

	function append(label: string, kind: 'letter' | 'number'): void {
		updateValue(`${value}${label}`);
		onSelect?.({ label, kind });
	}

	function tapWord(label: WordTarget['label']): void {
		onSelect?.({ label, kind: 'word' });
	}

</script>

<section class="ouija-input" aria-label="Ouija board novelty input">
	<div class="ouija-input__board-wrap">
		<img class="ouija-input__board" src={boardImageSrc} alt={boardImageAlt} />
		{#if showLetterButtons}
			{#each letterTargets as target (target.label)}
				<button
					type="button"
					class="ouija-input__hit"
					style={`left:${target.x}%; top:${target.y}%`}
					aria-label={`Select ${target.label}`}
					onclick={() => append(target.label, 'letter')}
				></button>
			{/each}
		{/if}
		{#if showWordButtons}
			{#each wordTargets as target (target.label)}
				<button
					type="button"
					class="ouija-input__hit ouija-input__hit--word"
					class:ouija-input__hit--no={target.label === 'NO'}
					class:ouija-input__hit--goodbye={target.label === 'GOOD BYE'}
					style={`left:${target.x}%; top:${target.y}%`}
					aria-label={`Select ${target.label}`}
					onclick={() => tapWord(target.label)}
				></button>
			{/each}
		{/if}
		{#if showNumberButtons}
			{#each numberTargets as target (target.label)}
				<button
					type="button"
					class="ouija-input__hit ouija-input__hit--number"
					style={`left:${target.x}%; top:${target.y}%`}
					aria-label={`Select ${target.label}`}
					onclick={() => append(target.label, 'number')}
				></button>
			{/each}
		{/if}
	</div>
</section>

<style>
	.ouija-input {
		width: min(720px, 100%);
		margin: 0 auto;
	}

	.ouija-input__board-wrap {
		position: relative;
		max-width: 560px;
		margin: 0 auto;
	}

	.ouija-input__board {
		width: 100%;
		display: block;
		border-radius: 10px;
		border: 1px solid #3e2c20;
		box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
	}

	.ouija-input__hit {
		position: absolute;
		transform: translate(-50%, -50%);
		width: 6.2%;
		aspect-ratio: 1 / 1;
		border-radius: 999px;
		border: 0;
		background: transparent;
		cursor: pointer;
	}

	.ouija-input__hit--word {
		width: 15%;
		height: 7%;
		border-radius: 999px;
	}

	.ouija-input__hit--no {
		width: 11%;
	}

	.ouija-input__hit--goodbye {
		width: 34%;
	}

	.ouija-input__hit--number {
		width: 5.4%;
	}

	.ouija-input__hit:focus-visible {
		outline: 2px solid rgba(255, 243, 210, 0.8);
		outline-offset: 2px;
	}

</style>
