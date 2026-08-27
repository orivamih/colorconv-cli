import { pathToFileURL } from 'node:url';

import { convert } from './color.ts';

export type Target = 'rgb' | 'hsl' | 'both';

export type CliOptions = {
  color: string;
  to: Target;
};

function parseTarget(value: string): Target {
  if (value === 'rgb' || value === 'hsl' || value === 'both') {
    return value;
  }
  throw new Error(`Unknown target: ${value}. Use rgb, hsl, or both.`);
}

export function parseArgs(argv: string[]): CliOptions {
  let color = '';
  let to: Target = 'both';

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === '--to') {
      const value = argv[index + 1];
      if (!value) {
        throw new Error('Missing value after --to');
      }
      to = parseTarget(value);
      index += 1;
    } else if (arg.startsWith('--to=')) {
      to = parseTarget(arg.slice('--to='.length));
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (color === '') {
      color = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }

  if (color === '') {
    throw new Error('Missing color value. Example: colorconv 3366ff --to hsl');
  }

  return { color, to };
}

export function run(argv: string[]): string {
  const options = parseArgs(argv);
  return convert(options.color, options.to);
}

export function main(argv: string[] = process.argv.slice(2)): number {
  try {
    console.log(run(argv));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main();
}
