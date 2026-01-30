import {ExpressionToken, type TokenKind} from './expression-token';

export class Digit extends ExpressionToken {
	readonly kind = 'digit' as const;
	readonly canStart = true;
	readonly accepts = new Set<TokenKind>(['digit', 'decimal', 'infix', 'postfix', 'close']);

	constructor(value: string) {
		super(value, value);
	}
}
