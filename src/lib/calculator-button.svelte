<script lang="ts" module>
	import type { Snippet } from 'svelte';
	import type { MouseEventHandler } from 'svelte/elements';
	import type { CalculatorContext } from './core/types';
	import type { Operation } from './core/operations';

	export type CalculatorButtonVariant = 'default' | 'function' | 'operator';

	export interface CalculatorButtonChildProps {
		context: CalculatorContext;
		variant: CalculatorButtonVariant;
		isWide: boolean;
		style: string;
		onclick: MouseEventHandler<HTMLButtonElement>;
	}

	export interface CalculatorButtonProps {
		operation: Operation;
		secondary?: Operation;
		label?: string;
		secondaryLabel?: string;
		variant?: CalculatorButtonVariant;
		span?: number;
		child?: Snippet<[CalculatorButtonChildProps]>;
	}
</script>

<script lang="ts">
	import { getCalculatorContext } from './core/context';

	let {
		operation,
		secondary,
		label,
		secondaryLabel,
		variant = 'default',
		span,
		child
	}: CalculatorButtonProps = $props();

	const context = getCalculatorContext();

	const active = $derived(
		context.calculator.operationMode === 'second' && secondary ? secondary : operation
	);

	const activeLabel = $derived(
		context.calculator.operationMode === 'second' && secondaryLabel
			? secondaryLabel
			: label ?? active.label
	);

	const isWide = $derived(span && span > 1 || false);
	const style = $derived(isWide && `grid-column: span ${span}` || '');

	function onclick() {
		context.calculator.dispatch({ type: 'operation', operation: active.operation });
	}
</script>

{#if child}
	{@render child({ context, variant, isWide, style, onclick })}
{:else}
	<button
		class={variant}
		class:wide={isWide}
		style={style}
		onclick={onclick}
	>
		{activeLabel}
	</button>
{/if}

<style>
    button {
        aspect-ratio: 1;
        border: none;
        border-radius: var(--calc-btn-border-radius, 50%);
        font-family: var(--calc-btn-font-family, inherit);
        font-size: var(--calc-btn-font-size, 22px);
        font-weight: var(--calc-btn-font-weight, 400);
        cursor: pointer;
        color: var(--calc-btn-color, #fff);
        background: var(--calc-btn-bg, #333336);
        transition: filter 0.1s;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    button:active {
        filter: brightness(var(--calc-btn-active-brightness, 1.4));
    }

    button.function {
        background: var(--calc-btn-fn-bg, #a5a5a5);
        color: var(--calc-btn-fn-color, #1c1c1e);
        font-weight: var(--calc-btn-fn-font-weight, 500);
    }

    button.operator {
        background: var(--calc-btn-op-bg, #ff9f0a);
        font-size: var(--calc-btn-op-font-size, 26px);
        font-weight: var(--calc-btn-op-font-weight, 500);
    }

    button.wide {
        aspect-ratio: auto;
        border-radius: var(--calc-btn-wide-border-radius, 32px);
        padding: var(--calc-btn-wide-padding, 0 24px);
        justify-content: flex-start;
    }
</style>
