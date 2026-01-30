import { createContext } from 'svelte';
import type { CalculatorContext } from './types';

export const [getCalculatorContext, setCalculatorContext] = createContext<CalculatorContext>();

