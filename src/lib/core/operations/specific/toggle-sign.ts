import type {CalculatorContext} from '../../types';
import {Prefix, Close} from '../../tokens';
import {Operation} from '../operation';

export class ToggleSign extends Operation {
	constructor() {
		super('specific.toggle-sign', '+/−');
	}

	execute(context: CalculatorContext) {
		context.calculator.setExpression([
			new Prefix('-(', '-('),
			...context.calculator.expression,
			new Close(),
		]);
	}
}
