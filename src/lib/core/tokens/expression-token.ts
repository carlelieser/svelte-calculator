export type TokenKind = 'digit' | 'decimal' | 'infix' | 'postfix' | 'prefix' | 'open' | 'close' | 'constant';

export abstract class ExpressionToken {
	abstract readonly kind: TokenKind;
	abstract readonly accepts: ReadonlySet<TokenKind>;
	readonly canStart: boolean = false;

	constructor(
		readonly display: string,
		readonly expression: string,
	) {}

	guard(_expression: Array<ExpressionToken>): boolean {
		return true;
	}

	static canInsert(expression: Array<ExpressionToken>, candidate: ExpressionToken): boolean {
		if (expression.length === 0) {
			if (!candidate.canStart) return false;
		} else {
			const last = expression[expression.length - 1];
			if (!last.accepts.has(candidate.kind)) return false;
		}

		return candidate.guard(expression);
	}
}
