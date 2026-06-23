/**
 * Extract Linear issue IDs from branch names and PR titles
 */
/**
 * Extract Linear issue IDs from arbitrary text
 * @param text - The text to parse (e.g. a branch name or PR title)
 * @param teamKeys - Optional list of team keys to filter by
 * @returns Array of unique issue identifiers
 */
export declare function parseIssuesFromText(text: string, teamKeys?: string[] | null): string[];
/**
 * Extract Linear issue IDs from a branch name
 * @param branchName - The branch name to parse
 * @param teamKeys - Optional list of team keys to filter by
 * @returns Array of unique issue identifiers
 */
export declare function parseIssuesFromBranch(branchName: string, teamKeys?: string[] | null): string[];
/**
 * Extract Linear issue IDs from a PR title
 * @param title - The pull request title to parse
 * @param teamKeys - Optional list of team keys to filter by
 * @returns Array of unique issue identifiers
 */
export declare function parseIssuesFromTitle(title: string, teamKeys?: string[] | null): string[];
