class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        const dp = Array.from({ length: s.length }, () => Array(s.length).fill(-1));
        function dfs(i, j) {
            if (i >= s.length && j >= s.length) return true;
            if (j >= s.length && i < j) return false;
            if (dp[i][j] !== -1) return dp[i][j];
            const currWord = s.substring(i, j + 1);
            let a,
                b = false;
            if (wordDict.includes(currWord)) {
                const strt = i + currWord.length;

                a = dfs(strt, j + 1);
            }
            b = dfs(i, j + 1);
            dp[i][j] = a || b;
            return dp[i][j];
        }
        return dfs(0, 0);
    }
}
