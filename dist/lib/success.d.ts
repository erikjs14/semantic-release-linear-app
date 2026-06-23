import { SuccessContext } from 'semantic-release';
import { PluginConfig } from '../types.js';
/**
 * Update Linear issues after a successful release
 */
export declare function success(pluginConfig: PluginConfig, context: SuccessContext): Promise<void>;
