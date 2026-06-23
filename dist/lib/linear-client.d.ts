import { LinearIssue, LinearLabel, LinearViewer } from '../types.js';
/**
 * Linear API client for GraphQL operations
 */
export declare class LinearClient {
    private apiKey;
    private apiUrl;
    constructor(apiKey: string);
    /**
     * Get the Authorization header value.
     * Personal API keys (lin_api_*) are used directly.
     * OAuth tokens need "Bearer " prefix.
     */
    private getAuthHeader;
    /**
     * Execute a GraphQL query
     */
    private query;
    /**
     * Test the API connection
     */
    testConnection(): Promise<LinearViewer>;
    /**
     * Find or create a label
     */
    ensureLabel(name: string, color?: string): Promise<LinearLabel>;
    /**
     * Get issue by identifier
     */
    getIssue(identifier: string): Promise<LinearIssue | null>;
    /**
     * Add label to issue (preserves existing labels)
     */
    addLabelToIssue(issueId: string, labelId: string): Promise<LinearIssue>;
    /**
     * Remove old version labels from issue
     */
    removeVersionLabels(issueId: string, labelPrefix: string): Promise<LinearIssue | null>;
    /**
     * Add comment to issue
     */
    addComment(issueId: string, body: string): Promise<{
        id: string;
    }>;
}
