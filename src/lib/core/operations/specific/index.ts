import {Prefix, Postfix, Infix, Open, Close, Constant} from '../../tokens';
import {AppendToken} from '../append-token';
import {Noop} from '../noop';
import {Clear, AllClear} from './clear';
import {Backspace} from './backspace';
import {MemoryRecall, MemoryClear} from './memory';
import {ToggleSign} from './toggle-sign';
import {ToggleSecond, ToggleAngleUnit} from './toggle-mode';

export const openParen = new AppendToken('specific.open-paren', new Open());
export const closeParen = new AppendToken('specific.close-paren', new Close());

export const square = new AppendToken('specific.square', new Postfix('²', '^2'));
export const cube = new AppendToken('specific.cube', new Postfix('³', '^3'));
export const power = new AppendToken('specific.power', new Infix('^', '^'));

export const squareRoot = new AppendToken('specific.square-root', new Prefix('√(', 'sqrt('));
export const cubeRoot = new AppendToken('specific.cube-root', new Prefix('∛(', 'cbrt('));
export const nthRoot = new AppendToken('specific.nth-root', new Prefix('root(', 'nthRoot('));

export const exp = new AppendToken('specific.exp', new Prefix('e^(', 'exp('));
export const expPower = new AppendToken('specific.exp-power', new Prefix('e^(', 'exp('));

export const log10 = new AppendToken('specific.log10', new Prefix('log(', 'log10('));
export const ln = new AppendToken('specific.ln', new Prefix('ln(', 'log('));
export const log2 = new AppendToken('specific.log2', new Prefix('log₂(', 'log2('));

export const sin = new AppendToken('specific.sin', new Prefix('sin(', 'sin('));
export const cos = new AppendToken('specific.cos', new Prefix('cos(', 'cos('));
export const tan = new AppendToken('specific.tan', new Prefix('tan(', 'tan('));
export const asin = new AppendToken('specific.asin', new Prefix('sin⁻¹(', 'asin('));
export const acos = new AppendToken('specific.acos', new Prefix('cos⁻¹(', 'acos('));
export const atan = new AppendToken('specific.atan', new Prefix('tan⁻¹(', 'atan('));

export const sinh = new AppendToken('specific.sinh', new Prefix('sinh(', 'sinh('));
export const cosh = new AppendToken('specific.cosh', new Prefix('cosh(', 'cosh('));
export const tanh = new AppendToken('specific.tanh', new Prefix('tanh(', 'tanh('));
export const asinh = new AppendToken('specific.asinh', new Prefix('sinh⁻¹(', 'asinh('));
export const acosh = new AppendToken('specific.acosh', new Prefix('cosh⁻¹(', 'acosh('));
export const atanh = new AppendToken('specific.atanh', new Prefix('tanh⁻¹(', 'atanh('));

export const factorial = new AppendToken('specific.factorial', new Postfix('!', '!'));
export const reciprocal = new AppendToken('specific.reciprocal', new Postfix('⁻¹', '^(-1)'));
export const absolute = new AppendToken('specific.absolute', new Prefix('abs(', 'abs('));
export const percent = new AppendToken('specific.percent', new Postfix('%', '/100'));

export const pi = new AppendToken('specific.pi', new Constant('π', 'pi'));
export const euler = new AppendToken('specific.euler', new Constant('e', 'e'));
export const random = new AppendToken('specific.random', new Constant('rand', 'random()'));

export const memoryClear = new MemoryClear();
export const memoryRecall = new MemoryRecall();
export const memoryAdd = new Noop('specific.memory-add', 'm+');
export const memorySubtract = new Noop('specific.memory-subtract', 'm−');

export const clear = new Clear();
export const allClear = new AllClear();
export const backspace = new Backspace();
export const toggleSign = new ToggleSign();
export const second = new ToggleSecond();
export const radDeg = new ToggleAngleUnit();
