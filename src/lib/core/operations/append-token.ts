import type {CalculatorContext, CalculatorOperation} from '../types';
import type {ExpressionToken} from '../tokens';
import {Operation} from './operation';

export class AppendToken<TOp extends string = CalculatorOperation> extends Operation<TOp> {
	constructor(
		operation: TOp,
		readonly token: ExpressionToken,
	) {
		super(operation, token.display);
	}

	execute(context: CalculatorContext) {
		context.calculator.setExpression([...context.calculator.expression, this.token]);
	}
}
