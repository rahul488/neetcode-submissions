class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        coins.sort((a, b) => a - b);
        const dp = Array.from({ length: coins.length }, () => Array(amount+1).fill(-1));
        function dfs(i, rem) {
            if (i >= coins.length || rem < 0) return 0;
            if (dp[i][rem] !== -1) return dp[i][rem];
            if (rem === 0) return 1;
            let take = 0,
                skip = 0;
            if (i >= 0 && coins[i] !== coins[i - 1]) {
                take += dfs(i, rem - coins[i]);
            }
            skip = dfs(i + 1, rem);
            dp[i][rem] = take + skip;
            return dp[i][rem];
        }
        return dfs(0, amount);
    }
}
