import type {CalculatorContext} from '../../types';
import {Operation} from '../operation';

export class Clear extends Operation {
	constructor() {
		super('specific.clear', 'C');
	}

	execute(context: CalculatorContext) {
		context.calculator.clearExpression();
	}
}

export class AllClear extends Operation {
	constructor() {
		super('specific.all-clear', 'AC');
	}

	execute(context: CalculatorContext) {
		context.calculator.clearExpression();
		context.calculator.result = '';
	}
}
