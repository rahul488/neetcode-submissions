class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    numDistinct(s, t) {
        if (s.length < t.length) return 0;
        
        const dp = Array.from({length:s.length+1}, () => Array(t.length+1).fill(-1));
        function dfs(i, j) {
            if (j >= t.length) {
                return 1;
            }
            if (i >= s.length) return 0;
          if(dp[i][j] !== -1) return dp[i][j];
            let count =0
            if (i < s.length && s[i] === t[j]) {
               count +=dfs(i + 1, j + 1);
            }
            count += dfs(i + 1, j);
            dp[i][j]=count;
            return dp[i][j];
        }
       return dfs(0, 0);
       
    }
}
