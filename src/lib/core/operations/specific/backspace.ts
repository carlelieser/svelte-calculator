import type {CalculatorContext} from '../../types';
import {Operation} from '../operation';

export class Backspace extends Operation {
	constructor() {
		super('specific.backspace', '⌫');
	}

	execute(context: CalculatorContext) {
		context.calculator.setExpression(context.calculator.expression.slice(0, -1));
	}
}
