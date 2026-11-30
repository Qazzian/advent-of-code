# 🎄 AdventOfCode-typescript-template 🎄

This is a TypeScript boilerplate for Advent of Code.

built with ❤️ and:

- [typescript](https://www.typescriptlang.org/) 👨‍💻
- [vitest](https://vitest.dev/) 🧪
- [bun](https://bun.sh/) 🧅

## 👷‍♂️ Project structure

the project has the following structure:

```
src
- years: contains the solutions for the puzzles
- scripts: scripts for downloading and testing the puzzles
- types: types and interfaces
- utils: utility scripts and libraries used for development and problem solving (i.e read an input file)
```

## 🚀 Getting started

This readme assumes you are using [npm](https://www.npmjs.com/) as package manager, but any other package manager will
do.

install all required dependencies with `npm i`

## 🎄 Adding a new puzzle

when the new AoC puzzle is available run `npm run init-day {day}`

replace `{day}` with the number of the advent day, i.e. `npm run init-day 2`.

This command will create a new directory in the `days` folder with the following content

- `Puzzle.ts`: the boilerplate module with the placeholder methods for solving both daily puzzles
- `Puzzle.test.ts`: A test file with tests each part of the puzzle.
- `index.txt`: the input file where to add the puzzle input

There is a default year hard coded in the init script, but you can override it by adding a year as well. E.G.
`npm run init-day 2 1999`.

The structure of the boilerplate module is the following:

```typescript
const first = (input: string) => {
	console.log(input);
	return 'solution 1';
};

const expectedFirstSolution = 'solution 1';

const second = (input: string) => {
	console.log(input);
	return 'solution 2';
};

const expectedSecondSolution = 'solution 2';

export { first, expectedFirstSolution, second, expectedSecondSolution };
```

## 🔧 Development

When your solution is ready, or when you want to start developing incrementally (watch mode) run `npm run dev {day}`
where
{day} is the day you are working on, i.e. `npm dev 1` will run the puzzle class for day 1.

## 🧪 Testing

You can run test for all puzzles against their expected output with `npm test` this will test all the solutions

## 🛫 Contributing

Every contribution is welcome. Just fork this repo and open an MR with your changes, and don't forget to add your name
to
the contributors section of this README.

## 👨👩 Contributors

[Qazzian](https://github.com/Qazzian)

[Francesco Maida](https://edge33.github.io)

[Devin Spikowski](https://github.com/vegeta897)

[Nitish Thiyagarajan](https://www.tnitish.com)

Forked from https://github.com/edge33/AdventOfCode-typescript-template
