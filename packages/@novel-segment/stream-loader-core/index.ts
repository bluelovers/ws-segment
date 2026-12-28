
import { createStreamLine, type IStreamLineWithValue } from './line';
import { createLoadStream, type ICallback, type IRuntime } from './stream';
import { createLoadStreamSync } from './sync';

export type {
	IStreamLineWithValue,
	ICallback,
	IRuntime,
};

export {
	createStreamLine,
	createLoadStream,
	createLoadStreamSync,
};
