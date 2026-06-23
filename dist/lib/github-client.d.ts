export interface PRSources {
    branches: string[];
    titles: string[];
}
/**
 * GitHub API client for GraphQL operations
 */
export declare class GitHubClient {
    private token;
    private apiUrl;
    constructor(token: string, apiUrl?: string);
    /**
     * Execute a GraphQL query
     */
    private query;
    /**
     * Get source strings (branch names and PR titles) for commits via associated PRs
     */
    getAssociatedPRSources(owner: string, repo: string, commitShas: string[]): Promise<PRSources>;
}
/**
 * Parse GitHub owner/repo from repository URL
 */
export declare function parseGitHubUrl(url: string): {
    owner: string;
    repo: string;
} | null;
