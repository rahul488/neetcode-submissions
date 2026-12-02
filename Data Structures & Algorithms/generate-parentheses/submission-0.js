class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        let len = n * 2,
            res = [],
            open = 0,
            close = 0;
        function gen(i, open, close, str = "") {
            if (i >= len) {
                res.push(str);
                return;
            }

            if (open < n) {
                gen(i + 1, open + 1, close, str + "(");
            }
            if (close < open) {
                gen(i + 1, open, close + 1, str + ")");
            }
        }
        gen(0, open, close, "");
        return res;
    }
}
