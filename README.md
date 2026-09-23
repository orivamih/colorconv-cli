# colorconv-cli

A small TypeScript CLI that converts hex colors to RGB and HSL. It accepts 3- or 6-digit hex values with or without a leading `#`.

```sh
node --experimental-strip-types src/cli.ts 3366ff --to hsl
```

The command prints:

```text
hsl(225, 100%, 60%)
```

Pass `--to rgb` for channels or `--to both` for both lines.
