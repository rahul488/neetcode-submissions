class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @param {string} s3
     * @return {boolean}
     */
    isInterleave(s1, s2, s3) {
        if (s1.length + s2.length > s3.length) return false;
        const dp = Array.from({ length: s1.length + 1 }, () => Array(s2.length + 1).fill(-1));
        function dfs(i, j, k) {
            if (k === s3.length) return i === s1.length && j === s2.length;
            if (dp[i][j] !== -1) return dp[i][j];
            let res1 = false,
                res2 = false;

            if (i < s1.length && s3[k] === s1[i]) {
                res1 = dfs(i + 1, j, k + 1);
            }
            if (j < s2.length && s3[k] === s2[j]) {
                res2 = dfs(i, j + 1, k + 1);
            }

            dp[i][j] = res1 || res2;
            return dp[i][j];
        }
        return dfs(0, 0, 0);
    }
}
