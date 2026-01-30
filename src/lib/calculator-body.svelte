<script lang="ts">
	let { variant, children }: { variant?: 'basic' | 'scientific'; children?: any } = $props();

	const columns = $derived(
		variant === 'basic' ? 'repeat(4, 1fr)'
		: variant === 'scientific' ? 'repeat(10, 1fr)'
		: undefined
	);
</script>

<div class="buttons" style:--calc-grid-columns={columns}>
	{@render children?.()}
</div>

<style>
    .buttons {
        display: grid;
        grid-template-columns: var(--calc-grid-columns, repeat(10, 1fr));
        gap: var(--calc-grid-gap, 8px);
        padding: var(--calc-grid-padding, 0 12px 12px);

        --calc-btn-border-radius: var(--calc-body-btn-border-radius, 9999px);
        --calc-btn-font-family: var(--calc-body-btn-font-family, inherit);
        --calc-btn-font-size: var(--calc-body-btn-font-size, 15px);
        --calc-btn-wide-border-radius: var(--calc-body-btn-wide-border-radius, 8px);
        --calc-btn-wide-padding: var(--calc-body-btn-wide-padding, 0 16px);
        --calc-btn-op-font-size: var(--calc-body-btn-op-font-size, 20px);
    }

    .buttons :global(button:where(button)) {
        aspect-ratio: auto;
        min-height: var(--calc-body-btn-min-height, 42px);
        padding: 0 4px;
    }

    .buttons :global(button.wide:where(button)) {
        padding: var(--calc-btn-wide-padding);
    }
</style>
