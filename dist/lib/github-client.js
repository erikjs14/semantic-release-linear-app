import fetch from 'node-fetch';
/**
 * GitHub API client for GraphQL operations
 */
export class GitHubClient {
    token;
    apiUrl;
    constructor(token, apiUrl = 'https://api.github.com') {
        this.token = token;
        this.apiUrl = apiUrl;
    }
    /**
     * Execute a GraphQL query
     */
    async query(query) {
        const graphqlUrl = `${this.apiUrl}/graphql`;
        const response = await fetch(graphqlUrl, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${this.token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query }),
        });
        const data = (await response.json());
        if (data.errors) {
            throw new Error(`GitHub API error: ${data.errors[0].message}`);
        }
        if (!data.data) {
            throw new Error('No data returned from GitHub API');
        }
        return data.data;
    }
    /**
     * Get source strings (branch names and PR titles) for commits via associated PRs
     */
    async getAssociatedPRSources(owner, repo, commitShas) {
        if (commitShas.length === 0)
            return { branches: [], titles: [] };
        // Build query for all commits
        const commitQueries = commitShas
            .map((sha, i) => `
        commit${i}: object(oid: "${sha}") {
          ... on Commit {
            oid
            associatedPullRequests(first: 10) {
              nodes {
                number
                headRefName
                title
              }
            }
          }
        }
      `)
            .join('\n');
        const query = `
      query GetAssociatedPRs {
        repository(owner: "${owner}", name: "${repo}") {
          ${commitQueries}
        }
      }
    `;
        const data = await this.query(query);
        // Extract unique branch names and PR titles
        const branches = new Set();
        const titles = new Set();
        for (const key of Object.keys(data.repository)) {
            const commit = data.repository[key];
            if (commit?.associatedPullRequests?.nodes) {
                for (const pr of commit.associatedPullRequests.nodes) {
                    if (pr.headRefName) {
                        branches.add(pr.headRefName);
                    }
                    if (pr.title) {
                        titles.add(pr.title);
                    }
                }
            }
        }
        return { branches: Array.from(branches), titles: Array.from(titles) };
    }
}
/**
 * Parse GitHub owner/repo from repository URL
 */
export function parseGitHubUrl(url) {
    if (!url)
        return null;
    // Handle various GitHub URL formats:
    // https://github.com/owner/repo.git
    // https://github.com/owner/repo
    // git@github.com:owner/repo.git
    // git+https://github.com/owner/repo.git
    const patterns = [
        /github\.com[/:]([^/]+)\/([^/.]+)(?:\.git)?/,
        /github\.com[/:]([^/]+)\/([^/]+)/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
        }
    }
    return null;
}
