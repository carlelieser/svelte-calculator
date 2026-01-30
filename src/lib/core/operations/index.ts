import * as digit from './digit';
import * as basic from './basic';
import * as specific from './specific';

export {Operation} from './operation';
export {AppendToken} from './append-token';
export {Noop} from './noop';
export {Equals} from './basic/equals';
export {Clear, AllClear} from './specific/clear';
export {Backspace} from './specific/backspace';
export {MemoryRecall, MemoryClear} from './specific/memory';
export {ToggleSign} from './specific/toggle-sign';
export {ToggleSecond, ToggleAngleUnit} from './specific/toggle-mode';

export {digit, basic, specific};

export const DEFAULT_OPERATIONS = [
	...Object.values(digit),
	...Object.values(basic),
	...Object.values(specific),
];
