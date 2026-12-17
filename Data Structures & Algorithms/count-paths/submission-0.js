class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        const dp = Array.from({ length: m }, () => Array(n).fill(-1));
        function path(i, j) {
            if (i >= m || j >= n) return 0;
            if (i === m - 1 && j === n - 1) return 1;
            if (dp[i][j] !== -1) {
                return dp[i][j];
            }
            dp[i][j] = path(i + 1, j) + path(i, j + 1);
            return dp[i][j];
        }
        return path(0, 0);
    }
}
