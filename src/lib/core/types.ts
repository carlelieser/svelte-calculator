import type { ExpressionToken } from './tokens';

export type { ExpressionToken };

export type CalculatorDigitOperation =
	| 'digit.zero' | 'digit.one' | 'digit.two' | 'digit.three' | 'digit.four'
	| 'digit.five' | 'digit.six' | 'digit.seven' | 'digit.eight' | 'digit.nine'
	| 'digit.decimal';

export type CalculatorBasicOperation =
	| 'basic.add' | 'basic.subtract' | 'basic.multiply' | 'basic.divide'
	| 'basic.equals';

export type CalculatorSpecificOperation =
	| 'specific.clear' | 'specific.all-clear'
	| 'specific.memory-clear' | 'specific.memory-recall' | 'specific.memory-add' | 'specific.memory-subtract'
	| 'specific.toggle-sign' | 'specific.percent'
	| 'specific.pi' | 'specific.euler'
	| 'specific.square' | 'specific.cube' | 'specific.power'
	| 'specific.square-root' | 'specific.cube-root' | 'specific.nth-root'
	| 'specific.exp' | 'specific.exp-power'
	| 'specific.log10' | 'specific.ln' | 'specific.log2'
	| 'specific.sin' | 'specific.cos' | 'specific.tan'
	| 'specific.asin' | 'specific.acos' | 'specific.atan'
	| 'specific.sinh' | 'specific.cosh' | 'specific.tanh'
	| 'specific.asinh' | 'specific.acosh' | 'specific.atanh'
	| 'specific.factorial' | 'specific.reciprocal' | 'specific.absolute'
	| 'specific.random' | 'specific.backspace'
	| 'specific.open-paren' | 'specific.close-paren'
	| 'specific.second' | 'specific.rad-deg';

export type CalculatorOperation = CalculatorDigitOperation | CalculatorBasicOperation | CalculatorSpecificOperation;

export interface OperationEvent {
	type: 'operation';
	operation: string;
}

export interface EvaluateEvent {
	type: 'evaluate';
	expression: Array<ExpressionToken>;
	result: string;
}

export interface FormatEvent {
	type: 'format';
	value: string;
}

export type CalculatorEvent = OperationEvent | EvaluateEvent | FormatEvent;

export interface CalculatorHook<T extends CalculatorEvent = CalculatorEvent> {
	type: T['type'];
	fn: (props: { event: T; context: CalculatorContext }) => void;
}

export type CalculatorOperationMode = 'first' | 'second';

export type CalculatorAngleUnit = 'degree' | 'radian';

export interface CalculatorState {
	expression: Array<ExpressionToken>;
	result: string;
	operationMode: CalculatorOperationMode;
	angleUnit: CalculatorAngleUnit;
	memory?: number;
	hooks: Array<CalculatorHook<any>>;

	setExpression(tokens: Array<ExpressionToken>): void;

	clearExpression(): void;

	addHook(hook: CalculatorHook<any>): void;

	removeHook(hook: CalculatorHook<any>): void;

	dispatch(event: CalculatorEvent): void;
}

export interface CalculatorContext {
	calculator: CalculatorState;
}
