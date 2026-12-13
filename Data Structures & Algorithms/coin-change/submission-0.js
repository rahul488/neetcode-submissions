class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        const dp = Array.from({ length: coins.length }, () => Array(amount+1).fill(-1));
        //1 2 3= 5
        function dfs(i, amt) {
            if (i >= coins.length) return Infinity;
            if (amt < 0) return Infinity;
            if (amt === 0) return 0;
            if (dp[i][amt] !== -1) return dp[i][amt];


            let take = 0,
                skip = 0;

            take = 1 + dfs(i, amt - coins[i]);
            skip = dfs(i + 1, amt);

            dp[i][amt] = Math.min(take, skip);
            return dp[i][amt];
        }
        let ans = dfs(0, amount);
        return ans === Infinity ? -1 : ans;
    }
}
