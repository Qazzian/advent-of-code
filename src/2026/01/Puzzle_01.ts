const first = (input: string) => {
	const idCount = parseInput(input);

	const top = Object.entries(idCount).sort(sortLines);
	return top.slice(0, 3).reduce((acc, curr) => {
		return acc * parseInt(curr[0]);
	}, 1);
};

const expectedFirstSolution = 186276;

const second = (input: string) => {
	const idCount = parseInput(input);

	const top = Object.entries(idCount).sort(sortLines);
	return top.slice(-3).reduce((acc, curr) => {
		return acc * parseInt(curr[0]);
	}, 1);
};

const expectedSecondSolution = 193050;

export { first, expectedFirstSolution, second, expectedSecondSolution };

function parseInput(input: string) {
	const lines = input.split('\n');
	const idCount: { [key: string]: number } = {};
	lines.forEach((line) => {
		if (idCount[line]) {
			idCount[line]++;
		} else {
			idCount[line] = 1;
		}
	});
	return idCount;
}

function sortLines(a, b) {
	return b[1] - a[1];
}
