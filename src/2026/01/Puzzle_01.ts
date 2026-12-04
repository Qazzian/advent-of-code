const first = (input: string) => {
	const lines = input.split('\n');
	const idCount: { [key: string]: number } = {};
	lines.forEach((line) => {
		if (idCount[line]) {
			idCount[line]++;
		} else {
			idCount[line] = 1;
		}
	});

	const top = Object.entries(idCount).sort(sortLines);
	return top.slice(0, 3).reduce((acc, curr) => {
		return acc * parseInt(curr[0]);
	}, 1);
};

const expectedFirstSolution = 186276;

const second = (input: string) => {
	return 'solution 2';
};

const expectedSecondSolution = 'solution 2';

export { first, expectedFirstSolution, second, expectedSecondSolution };

function sortLines(a, b) {
	return b[1] - a[1];
}
