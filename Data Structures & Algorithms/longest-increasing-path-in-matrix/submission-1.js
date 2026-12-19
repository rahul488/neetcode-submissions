class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number}
     */
    longestIncreasingPath(matrix) {
        const dp = Array.from({ length: matrix.length }, () => Array(matrix[0].length).fill(-1));

        const directions = [
            [-1, 0], // up
            [1, 0], // down
            [0, -1], // left
            [0, 1], // right
        ];

        function lip(i, j, prev) {
            if (
                i < 0 ||
                i >= matrix.length ||
                j < 0 ||
                j >= matrix[0].length ||
                matrix[i][j] <= prev
            ) {
                return 0;
            }

            if (matrix[i][j] === -1) return 0;

            if (dp[i][j] !== -1) return dp[i][j];

            let rH = 1 + lip(i + directions[0][0], j + directions[0][1], matrix[i][j]);
            let lH = 1 + lip(i + directions[1][0], j + directions[1][1], matrix[i][j]);
            let uV = 1 + lip(i + directions[2][0], j + directions[2][1], matrix[i][j]);
            let dV = 1 + lip(i + directions[3][0], j + directions[3][1], matrix[i][j]);

            dp[i][j] = Math.max(rH, lH, uV, dV);

            return dp[i][j];
        }

        let maxLip = 0;

        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[0].length; j++) {
                maxLip = Math.max(maxLip, lip(i, j, -Infinity));
            }
        }

        return maxLip;
    }
}
