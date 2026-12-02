class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        function dfs(i, j, idx) {
            if (idx === word.length) return true;
            if (i < 0 || i >= board.length || j < 0 || j >= board[0].length) return false;
            if (board[i][j] === "#") return false;
            if (board[i][j] !== word[idx]) return false;
            let temp = board[i][j];
            board[i][j] = "#";
            let found =
                dfs(i + 1, j, idx + 1) ||
                dfs(i - 1, j, idx + 1) ||
                dfs(i, j + 1, idx + 1) ||
                dfs(i, j - 1, idx + 1);
            board[i][j] = temp;

            return found;
        }
        let visited = Array.from({ length: board.length }, () =>
            Array(board[0].length).fill(false),
        );
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[0].length; j++) {
                if (dfs(i, j, 0)) {
                    return true;
                }
            }
        }
        return false;
    }
}
