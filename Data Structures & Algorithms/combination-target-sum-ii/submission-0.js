class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        let res = [];
        candidates.sort((a, b) => a - b);
        function dfs(i, ar, sum) {
            if (sum === target) {
                res.push([...ar]);
                return;
            }
            if (i >= candidates.length || sum > target) {
                return;
            }

            ar.push(candidates[i]);
            dfs(i + 1, ar, sum + candidates[i]);
            ar.pop();
            let next = i + 1;

            while (next < candidates.length && candidates[next] === candidates[i]) {
                next++;
            }
            dfs(next, ar, sum);
        }
        dfs(0, [], 0);
        return res;
    }
}
