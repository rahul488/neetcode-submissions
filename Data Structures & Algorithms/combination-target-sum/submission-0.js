class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        let res = [];

        function dfs(i, ar, sum) {
            if (i >= nums.length || sum > target) return;
            if (sum === target) {
                res.push([...ar]);
                return target;
            }
            ar.push(nums[i]);
            dfs(i, ar, sum+nums[i]);
            ar.pop();
            dfs(i + 1, ar, sum);
        }
        dfs(0, [], 0);
        return res;
    }
}
