import {ExpressionToken, type TokenKind} from './expression-token';

export class Decimal extends ExpressionToken {
	readonly kind = 'decimal' as const;
	readonly accepts = new Set<TokenKind>(['digit']);

	constructor() {
		super('.', '.');
	}

	override guard(expression: Array<ExpressionToken>): boolean {
		for (let i = expression.length - 1; i >= 0; i--) {
			const kind = expression[i].kind;
			if (kind === 'decimal') return false;
			if (kind !== 'digit') break;
		}
		return true;
	}
}
