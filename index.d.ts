/** Values supported by the original arithmetic helpers. JavaScript coercion applies. */
export type LegacyNumber = number | string | boolean | null;
export type LegacyResult = number | "Not a number";
/** Numeric strings can cause concatenation, so addition may return any string. */
export function addition(num1?: LegacyNumber, num2?: LegacyNumber): number | string;
export function multiplication(num1?: LegacyNumber, num2?: LegacyNumber): LegacyResult;
export function substraction(num1?: LegacyNumber, num2?: LegacyNumber): LegacyResult;
export const subtraction: typeof substraction;
export function division(num1?: LegacyNumber, num2?: LegacyNumber): LegacyResult;
export function sum(values: readonly number[]): number;
export function average(values: readonly number[]): number;
export function median(values: readonly number[]): number;
export function percentage(part: number, whole: number): number;
export function clamp(value: number, min: number, max: number): number;
export function round(value: number, decimals?: number): number;
