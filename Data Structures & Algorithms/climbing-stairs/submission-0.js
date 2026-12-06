class Solution {
    /**
     * @param {number} n
     * @return {number}
     */

    climbStairs(n) {
        let dp = Array(n).fill(0);
        function dfs(n) {
            if (n <= 1) return 1;
            if (dp[n]) return dp[n];
            dp[n] = dfs(n - 1) + dfs(n - 2);
            return dp[n];
        }
        return dfs(n);
    }
}
