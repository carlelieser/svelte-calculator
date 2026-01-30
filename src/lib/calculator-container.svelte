<script lang="ts">
	let {children, ...restProps} = $props();
</script>

<div class="calculator {restProps.class}" {...restProps}>
    {@render children?.()}
</div>

<style>
    .calculator {
        /* Container */
        font-family: var(--calc-font-family, -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif, system-ui), serif;
        background: var(--calc-bg, #1c1c1e);
        border-radius: var(--calc-border-radius, 2rem);
        padding: var(--calc-padding, 1rem);

        flex: 1;
        user-select: none;
        display: flex;
        flex-direction: column;
    }
</style>