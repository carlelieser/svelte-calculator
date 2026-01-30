<script lang="ts">
	import {getCalculatorContext} from "./core/context";

	const context = getCalculatorContext();
</script>

<div class="display">
    <span class="result">
		{context.calculator.result || '0'}
	</span>
	<span class="expression">{context.calculator.expression.map(t => t.display).join('') || '0'}</span>
</div>

<style>
	.display {
		text-align: right;
		padding: var(--calc-display-padding, 20px 12px 12px);
		min-height: var(--calc-display-min-height, 72px);
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		justify-content: flex-end;
		gap: var(--calc-display-gap, 4px);
	}

	.expression {
		color: var(--calc-expression-color, #fff);
		font-size: var(--calc-expression-font-size, 48px);
		font-weight: var(--calc-expression-font-weight, 300);
		line-height: 1;
		transition: font-size 0.1s;
	}

	.result {
		color: var(--calc-result-color, #a5a5a5);
		font-size: var(--calc-result-font-size, 18px);
		font-weight: var(--calc-result-font-weight, 300);
		line-height: 1;
		min-height: 20px;
		word-break: break-all;
	}
</style>
