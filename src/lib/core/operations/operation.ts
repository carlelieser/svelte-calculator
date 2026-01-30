import type {CalculatorContext, CalculatorHook, CalculatorOperation, OperationEvent} from '../types';

export abstract class Operation<TOp extends string = CalculatorOperation> implements CalculatorHook<OperationEvent> {
	readonly type = 'operation' as const;

	constructor(
		readonly operation: TOp,
		readonly label: string,
	) {}

	abstract execute(context: CalculatorContext): void;

	fn = ({event, context}: {event: OperationEvent; context: CalculatorContext}) => {
		if (event.operation === this.operation) {
			this.execute(context);
		}
	};
}
