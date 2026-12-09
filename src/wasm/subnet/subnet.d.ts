/* tslint:disable */
/* eslint-disable */

export function calc(cidr: string): any;

export function overlaps(cidrs: string[]): any;

export function splitCount(cidr: string, count: number): any;

export function splitHosts(cidr: string, hosts: number): any;

export function splitPrefix(cidr: string, prefix: number): any;

export function summarize(cidrs: string[]): any;

/**
 * `names` and `hosts` are parallel arrays.
 */
export function vlsm(cidr: string, names: string[], hosts: Uint32Array | number[]): any;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly calc: (a: number, b: number) => [number, number, number];
    readonly overlaps: (a: number, b: number) => [number, number, number];
    readonly splitCount: (a: number, b: number, c: number) => [number, number, number];
    readonly splitHosts: (a: number, b: number, c: number) => [number, number, number];
    readonly splitPrefix: (a: number, b: number, c: number) => [number, number, number];
    readonly summarize: (a: number, b: number) => [number, number, number];
    readonly vlsm: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __externref_drop_slice: (a: number, b: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
