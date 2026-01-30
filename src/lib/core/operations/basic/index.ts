import {Infix} from '../../tokens';
import {AppendToken} from '../append-token';
import {Equals} from './equals';

export const add = new AppendToken('basic.add', new Infix(' + ', ' + '));
export const subtract = new AppendToken('basic.subtract', new Infix(' − ', ' - '));
export const multiply = new AppendToken('basic.multiply', new Infix(' × ', ' * '));
export const divide = new AppendToken('basic.divide', new Infix(' ÷ ', ' / '));
export const equals = new Equals();
