import type {CalculatorContext} from '../../types';
import {Operation} from '../operation';

export class ToggleSecond extends Operation {
	constructor() {
		super('specific.second', '2nd');
	}

	execute(context: CalculatorContext) {
		context.calculator.operationMode = context.calculator.operationMode === 'first' ? 'second' : 'first';
	}
}

export class ToggleAngleUnit extends Operation {
	constructor() {
		super('specific.rad-deg', 'RAD');
	}

	execute(context: CalculatorContext) {
		context.calculator.angleUnit = context.calculator.angleUnit === 'degree' ? 'radian' : 'degree';
	}
}
