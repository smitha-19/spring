package com.example.FrontBackEnd;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class CalcControler {
    @GetMapping("/calc/add/{num1}/{num2}")
    public Map<String, Object> Add(@PathVariable int num1, @PathVariable int num2) {
        return Map.of("operation", "addition", "result", num1 + num2);
    }

    @GetMapping("/calc/sin/{num3}")
    public double Sin(@PathVariable int num3) {
        return Math.sin(num3);
    }

    @GetMapping("/calc/cos/{num3}")
    public double Cos(@PathVariable int num3) {
        return Math.cos(num3);
    }

    @GetMapping("/calc/tan/{num3}")
    public double Tan(@PathVariable int num3) {
        return Math.tan(num3);
    }

    @GetMapping("/calc/ln/{num}")
    public double ln(@PathVariable double num) {
        return Math.log(num);
    }

    @GetMapping("/spiral")
    public String spiral() {
        int[][] matrix = {
                {1, 2, 3, 4},
                {5, 6, 7, 8},
                {9, 10, 11, 12},
                {13, 14, 15, 16}
        };
        int top = 0;
        int bottom = matrix.length - 1;
        int left = 0;
        int right = matrix[0].length - 1;

        StringBuilder result = new StringBuilder();

        while (top <= bottom && left <= right) {

            for (int i = left; i <= right; i++) {
                result.append(matrix[top][i]).append(" ");
            }
            top++;

            for (int i = top; i <= bottom; i++) {
                result.append(matrix[i][right]).append(" ");
            }
            right--;

            if (top <= bottom) {
                for (int i = right; i >= left; i--) {
                    result.append(matrix[bottom][i]).append(" ");
                }
                bottom--;
            }

            if (left <= right) {
                for (int i = bottom; i >= top; i--) {
                    result.append(matrix[i][left]).append(" ");
                }
                left++;
            }
        }
        return result.toString();
    }
}