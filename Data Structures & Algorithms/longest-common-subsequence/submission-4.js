class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) {
        let a = "",
            b = "";

        if (text1.length > text2.length) {
            a = text1;
            b = text2;
        } else {
            a = text2;
            b = text1;
        }
        const dp = Array.from({ length: a.length }, () => Array(b.length).fill(-1));
        function lcs(i, j) {
            if (i >= a.length || j >= b.length) return 0;
            let count = 0;
            if (dp[i][j] !== -1) return dp[i][j];
            if (a[i] === b[j]) {
                count = 1 + lcs(i + 1, j + 1);
            } else {
                count = Math.max(lcs(i + 1, j), lcs(i, j + 1));
            }
            dp[i][j] = count;
            return dp[i][j];
        }
        return lcs(0, 0);
    }
}
