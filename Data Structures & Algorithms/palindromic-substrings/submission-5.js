
class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let count = 0;
        const n = s.length;

        const dp = Array.from(
            { length: n },
            () => Array(n).fill(-1)
        );

        function dfs(i, j) {
            if (i > j || j >= n) return false;

            if (dp[i][j] !== -1) {
                return dp[i][j];
            }

            if (s[i] !== s[j]) {
                dp[i][j] = false;
                return false;
            }

            if (j - i <= 2) {
                dp[i][j] = true;
            } else {
                dp[i][j] = dfs(i + 1, j - 1);
            }

            return dp[i][j];
        }

        for (let i = 0; i < n; i++) {
            for (let j = i; j < n; j++) {
                if (dfs(i, j)) {
                    count++;
                }
            }
        }

        return count;
    }
}
