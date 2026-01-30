import {ExpressionToken, type TokenKind} from './expression-token';

export class Prefix extends ExpressionToken {
	readonly kind = 'prefix' as const;
	readonly canStart = true;
	readonly accepts = new Set<TokenKind>(['digit', 'prefix', 'open', 'constant']);
}
