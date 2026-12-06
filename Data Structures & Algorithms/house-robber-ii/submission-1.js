class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length === 1) return nums[0]
        let dp = Array(nums.length).fill(-1);
        function dfs(i, flag = 0) {
            if (flag === 0 && i >= nums.length - 1) return 0;
            if (flag !== 0 && i >= nums.length) return 0;
            if (dp[i] !== -1) return dp[i];
            let take = nums[i] + dfs(i + 2, flag);
            let skip = dfs(i + 1, flag);

            dp[i] = Math.max(take, skip);
            return dp[i];
        }
        let a = dfs(0, 0);
        dp = Array(nums.length).fill(-1);
        let b = dfs(1, 1);

        return Math.max(a, b);
    }
}
