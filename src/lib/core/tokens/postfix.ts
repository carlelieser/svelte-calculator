import {ExpressionToken, type TokenKind} from './expression-token';

export class Postfix extends ExpressionToken {
	readonly kind = 'postfix' as const;
	readonly accepts = new Set<TokenKind>(['infix', 'postfix', 'close']);
}
