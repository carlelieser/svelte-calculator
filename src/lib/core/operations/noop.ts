import type {CalculatorContext} from '../types';
import {Operation} from './operation';

export class Noop extends Operation {
	execute(_context: CalculatorContext) {}
}
