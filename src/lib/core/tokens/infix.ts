import {ExpressionToken, type TokenKind} from './expression-token';

export class Infix extends ExpressionToken {
	readonly kind = 'infix' as const;
	readonly accepts = new Set<TokenKind>(['digit', 'prefix', 'open', 'constant']);
}
