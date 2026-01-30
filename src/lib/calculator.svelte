<script lang="ts">
	import { setCalculatorContext } from './core/context';
	import { CalculatorState } from './core/state.svelte.js';

	let { children } = $props();

	setCalculatorContext({ calculator: new CalculatorState() });
</script>

{@render children()}
