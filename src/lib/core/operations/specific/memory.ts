import type {CalculatorContext} from '../../types';
import {Digit} from '../../tokens';
import {Operation} from '../operation';

export class MemoryRecall extends Operation {
	constructor() {
		super('specific.memory-recall', 'mr');
	}

	execute(context: CalculatorContext) {
		const value = String(context.calculator.memory ?? 0);
		context.calculator.setExpression([...context.calculator.expression, new Digit(value)]);
	}
}

export class MemoryClear extends Operation {
	constructor() {
		super('specific.memory-clear', 'mc');
	}

	execute(context: CalculatorContext) {
		context.calculator.memory = 0;
	}
}
