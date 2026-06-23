/**
 * Module-level storage for Linear context between semantic-release hooks.
 * semantic-release creates separate context objects per hook, so we need
 * to store shared state here.
 */
let linearContext = null;
/** Store Linear context for access across hooks */
export function setLinearContext(ctx) {
    linearContext = ctx;
}
export function getLinearContext() {
    return linearContext;
}
