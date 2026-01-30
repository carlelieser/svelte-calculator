import {ExpressionToken, type TokenKind} from './expression-token';

export class Constant extends ExpressionToken {
	readonly kind = 'constant' as const;
	readonly canStart = true;
	readonly accepts = new Set<TokenKind>(['infix', 'postfix', 'close']);
}
