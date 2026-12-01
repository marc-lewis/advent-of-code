package main

import (
	"fmt"
	"os"
	"strings"
)

func main() {
	file, err := os.ReadFile("example.txt")
	if err != nil {
		panic(err)
	}

	// create a 2d array of the file where an '.' is false and a '@' is true
	lines := strings.Split(string(file), "\n")
	grid := make([][]bool, len(lines))
	for i := range grid {
		grid[i] = make([]bool, len(lines[i]))
	}

	for i := range lines {
		for j := range lines[i] {
			if lines[i][j] == '.' {
				grid[i][j] = false
			} else {
				grid[i][j] = true
			}
		}
	}
	accessibleCount := 0
	// loop through each grid item and check it's surrounding 8 items. if four or less are true, then it is accessible
	for i := range grid {
		for j := range grid[i] {
			if isAccessible(grid, i, j) {
				accessibleCount++
			}
		}
	}
	fmt.Println(accessibleCount)
}
// update this func to check if the grid x y exists to avoid out of range errors
func isAccessible(grid [][]bool, i int, j int) bool {
	accessibleCount := 0
	for di := -1; di <= 1; di++ {
		for dj := -1; dj <= 1; dj++ {
			if di == 0 && dj == 0 {
				continue
			}
			if i+di >= 0 && i+di < len(grid) && j+dj >= 0 && j+dj < len(grid[i]) && grid[i+di][j+dj] {
				accessibleCount++
			}
		}
	}
	return accessibleCount <= 4
}
