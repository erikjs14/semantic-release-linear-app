import { VerifyConditionsContext } from 'semantic-release';
import { PluginConfig } from '../types.js';
/**
 * Verify the plugin configuration and Linear API access
 */
export declare function verifyConditions(pluginConfig: PluginConfig, context: VerifyConditionsContext): Promise<void>;
