import type Puzzle from './types/Puzzle';
import readFile from './utils/readFile';

const args = process.argv.slice(2);
const day = args[0];
const year = args[1] ?? '2026';

if (!day) {
	console.error('No day specified run with npm run dev {day}');
	process.exit(1);
}
console.log(`Solving Day #${day} ${year}`);
(async () => {
	let input = '';
	try {
		const puzzlePath = `src/${year}/${day}`;
		input = await readFile(`${puzzlePath}/input.txt`);
	} catch (error) {
		console.error(error);
		process.exit(1);
	}
	const { first, second }: Puzzle = await import(
		`./${year}/${day}/Puzzle_${day}`
	);

	console.log(first(input));
	console.log(second(input));
})();
