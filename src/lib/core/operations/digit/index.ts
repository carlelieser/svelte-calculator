import {Digit as DigitToken, Decimal as DecimalToken} from '../../tokens';
import {AppendToken} from '../append-token';

export const zero = new AppendToken('digit.zero', new DigitToken('0'));
export const one = new AppendToken('digit.one', new DigitToken('1'));
export const two = new AppendToken('digit.two', new DigitToken('2'));
export const three = new AppendToken('digit.three', new DigitToken('3'));
export const four = new AppendToken('digit.four', new DigitToken('4'));
export const five = new AppendToken('digit.five', new DigitToken('5'));
export const six = new AppendToken('digit.six', new DigitToken('6'));
export const seven = new AppendToken('digit.seven', new DigitToken('7'));
export const eight = new AppendToken('digit.eight', new DigitToken('8'));
export const nine = new AppendToken('digit.nine', new DigitToken('9'));
export const decimal = new AppendToken('digit.decimal', new DecimalToken());
