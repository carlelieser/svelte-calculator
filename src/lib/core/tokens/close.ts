import {ExpressionToken} from './expression-token';
import type {TokenKind} from './expression-token';

export class Close extends ExpressionToken {
	readonly kind = 'close' as const;
	readonly accepts = new Set<TokenKind>(['infix', 'postfix', 'close']);

	constructor(display: string = ')', evalStr: string = ')') {
		super(display, evalStr);
	}

	override guard(expression: Array<ExpressionToken>): boolean {
		let depth = 0;
		for (const token of expression) {
			if (token.kind === 'prefix' || token.kind === 'open') depth++;
			if (token.kind === 'close') depth--;
		}
		return depth > 0;
	}
}
