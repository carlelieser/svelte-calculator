import {evaluate} from 'mathjs';
import type {CalculatorContext} from '../../types';
import {Operation} from '../operation';

export class Equals extends Operation {
	constructor() {
		super('basic.equals', '=');
	}

	execute(context: CalculatorContext) {
		try {
			const expression = context.calculator.expression;
			const expr = expression.map(t => t.expression).join('');
			const value = evaluate(expr);
			const result = parseFloat(Number(value).toPrecision(12));

			context.calculator.result = isFinite(result) ? String(result) : 'Error';
			context.calculator.clearExpression();
			context.calculator.dispatch({ type: 'evaluate', expression, result: context.calculator.result });
		} catch {
			context.calculator.result = 'Error';
		}
	}
}
