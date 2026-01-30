import type { CalculatorContext, CalculatorEvent, CalculatorHook, CalculatorState as ICalculatorState } from './types';
import { ExpressionToken as ExpressionTokenClass, type ExpressionToken } from './tokens';
import { DEFAULT_OPERATIONS } from './operations';

export class CalculatorState implements ICalculatorState {
	expression: Array<ExpressionToken> = $state([]);
	result: string = $state('');
	operationMode: ICalculatorState['operationMode'] = $state('first');
	angleUnit: ICalculatorState['angleUnit'] = $state('degree');
	memory: number = $state(0);
	hooks: Array<CalculatorHook<any>> = $state([...DEFAULT_OPERATIONS]);

	constructor(overrides: Partial<Pick<ICalculatorState, 'expression' | 'result' | 'operationMode' | 'angleUnit' | 'memory' | 'hooks'>> = {}) {
		Object.assign(this, overrides);
	}

	setExpression(tokens: Array<ExpressionToken>): void {
		for (let i = 0; i < tokens.length; i++) {
			const preceding = tokens.slice(0, i);
			if (!ExpressionTokenClass.canInsert(preceding, tokens[i])) return;
		}
		this.expression = tokens;
	}

	clearExpression(): void {
		this.expression = [];
	}

	addHook(hook: CalculatorHook<any>): void {
		this.hooks.push(hook);
	}

	removeHook(hook: CalculatorHook<any>): void {
		const i = this.hooks.indexOf(hook);
		if (i !== -1) this.hooks.splice(i, 1);
	}

	dispatch(event: CalculatorEvent): void {
		const context: CalculatorContext = { calculator: this };
		for (const hook of this.hooks) {
			if (hook.type === event.type) {
				hook.fn({ event, context });
			}
		}
	}
}