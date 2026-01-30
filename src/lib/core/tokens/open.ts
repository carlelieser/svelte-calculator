import {ExpressionToken, type TokenKind} from './expression-token';

export class Open extends ExpressionToken {
	readonly kind = 'open' as const;
	readonly canStart = true;
	readonly accepts = new Set<TokenKind>(['digit', 'prefix', 'open', 'constant']);

	constructor(display: string = '(', evalStr: string = '(') {
		super(display, evalStr);
	}
}
