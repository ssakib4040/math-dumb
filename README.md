# math-dumb

A simple math package for JavaScript and TypeScript.

## Install

```sh
npm install math-dumb
```

## Usage

```js
const math = require('math-dumb');

math.addition(5, 4);       // 9
math.multiplication(5, 4); // 20
math.subtraction(5, 4);    // 1
math.division(5, 4);       // 1.25

math.sum([1, 2, 3]);         // 6
math.average([1, 2, 3]);     // 2
math.median([1, 2, 3]);      // 2
math.percentage(15, 60);     // 25
math.clamp(12, 0, 10);      // 10
math.round(1.005, 2);        // 1.01
```

The original spelling, `substraction`, still works too.

### TypeScript

```ts
import { addition, average } from 'math-dumb';

addition(5, 4);      // 9
average([2, 4, 6]); // 4
```

## A few things to know

- Use numbers for the most predictable results.
- The original arithmetic functions return `"Not a number"` for invalid numeric inputs. They also follow JavaScript's usual conversion and division rules.
- `sum`, `average`, and `median` need a non-empty array of finite numbers.
- `percentage` needs a nonzero whole; `clamp` needs a minimum no greater than its maximum.
- `round` accepts 0 to 100 decimal places and rounds ties toward positive infinity.
- The newer helpers throw an error for invalid inputs. Results are subject to JavaScript floating-point precision.

## Development

Run tests with Node.js 18 or later:

```sh
npm test
```

## License

ISC
