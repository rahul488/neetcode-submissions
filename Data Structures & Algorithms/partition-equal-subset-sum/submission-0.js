class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        const sum = nums.reduce((acc, curr) => acc + curr, 0);
        if (sum % 2 !== 0) return false;
        const target = Math.floor(sum / 2);

        const dp = Array.from({ length: nums.length }, () => Array(target+1).fill(-1));

        function dfs(i, rem) {
            if (rem === 0) return true;

            if (rem < 0 || i >= nums.length) return false;

            if (dp[i][rem] !== -1) return dp[i][rem];

            const take = dfs(i + 1, rem - nums[i]);

            const skip = dfs(i + 1, rem);

            dp[i][rem] = take || skip;

            return dp[i][rem];
        }
        return dfs(0, target);
    }
}
