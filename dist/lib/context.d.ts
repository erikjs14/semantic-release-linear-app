import { LinearContext } from '../types.js';
/** Store Linear context for access across hooks */
export declare function setLinearContext(ctx: LinearContext): void;
export declare function getLinearContext(): LinearContext | null;
