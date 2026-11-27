import { existsSync, mkdirSync, writeFileSync } from 'fs';
import path from 'path';
import handlebars from 'handlebars';
import { readFileSync } from 'node:fs';

/**
 * Creates the boilerplate code for a new puzzle
 * Usage: npm run init-day {dayNumber}  i.e. npm run 1
 * It will create a new folder under src/2026/{dayNumber}
 * with the boilerplate code to build the solution, and an empty input .txt file.
 * Optionally you can supply a year at the end e.g. `npm run initDay 1 1990`
 * will create src/1990/01
 * THe default year is hard coded and needs to be updated.
 */

const args = process.argv.slice(2);
const day = args[0];
const year = args[1] ?? '2026';

if (!day) {
	console.log('Please run with the day to bootstrap, i.e. npm run init-day 1');
}
console.log(`creating template for day ${year}/${day}`);
const newDayPath = path.join('src', year, day);

if (!existsSync(path.join('src', year))) {
	mkdirSync(path.join('src', year));
}

if (existsSync(newDayPath)) {
	console.log(`day ${year}/${day} already exists`);
	process.exit(0);
}
mkdirSync(newDayPath);
parseFile(`${__dirname}/Puzzle.ts.hbs`, `${newDayPath}/Puzzle_${day}.ts`, {
	day,
	year,
});
parseFile(
	`${__dirname}/Puzzle.test.ts.hbs`,
	`${newDayPath}/Puzzle_${day}.test.ts`,
	{
		day,
		year,
	}
);
writeFileSync(`${newDayPath}/input.txt`, '');
writeFileSync(`${newDayPath}/example-test-1.txt`, '');
writeFileSync(`${newDayPath}/example-test-2.txt`, '');

function parseFile(
	filePath: string,
	outputPath: string,
	{ day, year }: { day: string; year: string }
) {
	const templateString = readFileSync(filePath, { encoding: 'utf8' });
	const template = handlebars.compile(templateString);
	const fileOut = template({ day, year });
	writeFileSync(outputPath, fileOut);
}
