class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        let res = [];
        const map = new Map();

        map.set("2", "abc");
        map.set("3", "def");
        map.set("4", "ghi");
        map.set("5", "jkl");
        map.set("6", "mno");
        map.set("7", "pqrs");
        map.set("8", "tuv");
        map.set("9", "wxyz");

        if(!digits.length) return res;

        function dfs(i, str) {
            if (i >= digits.length) {
                res.push(str);
                return;
            }
            let charAr = map.get(digits[i]);
            for (let j = 0; j < charAr.length; j++) {
                dfs(i + 1, str + charAr[j]);
            }
        }

        dfs(0, "");
        return res;
    }
}
