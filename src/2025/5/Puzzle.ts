import { BinaryTree } from '../../utils/BinaryTree.js';

interface Range {
	start: number;
	end: number;
}

const first = (input: string) => {
	const [allRanges, allIds] = input.split('\n\n');
	const rangeList = allRanges.split('\n');
	const rangeTree = new BinaryTree<Range>(
		parseRange(rangeList[0]),
		sortRange,
		mergeRange
	);
	rangeList.forEach((r) => {
		rangeTree.insert(parseRange(r));
	});

	const ids = allIds.split('\n');
	let freshCount = 0;
	ids.forEach((id) => {
		if (rangeTree.has(parseRange(id))) {
			freshCount++;
		}
	});

	return freshCount;
};

const expectedFirstSolution = 3;

const second = (input: string) => {
	const [allRanges] = input.split('\n\n');
	const rangeList = allRanges.split('\n');
	const rangeTree = new BinaryTree<Range>(
		parseRange(rangeList[0]),
		sortRange,
		mergeRange
	);
	rangeList.forEach((r) => {
		rangeTree.insert(parseRange(r));
	});

	let idCount = 0;
	rangeTree.depthFirst((range) => {
		idCount += rangeSize(range);
		// TODO
		return range;
	});
	return idCount;
};

const expectedSecondSolution = 14;

export { first, expectedFirstSolution, second, expectedSecondSolution };

export function parseRange(str: string): Range {
	const [start, end] = str.split('-');
	return {
		start: parseInt(start),
		end: parseInt(end ?? start),
	};
}

export function sortRange(rangeA: Range | null, rangeB: Range | null): number {
	if (!rangeA && !rangeB) {
		return 0;
	}
	if (!rangeA) {
		return 1;
	}
	if (!rangeB || rangeB.end < rangeA.start) {
		return -1;
	}
	if (rangeB.start > rangeA.end) {
		return 1;
	}
	return 0;
}

export function mergeRange(rangeA: Range, rangeB: Range) {
	return {
		start: Math.min(rangeA.start, rangeB.start),
		end: Math.max(rangeA.end, rangeB.end),
	};
}

export function rangeSize(range: Range) {
	let count = 0;
	for (let i = range.start; i <= range.end; i++) {
		count += 1;
	}
	return count;
}
