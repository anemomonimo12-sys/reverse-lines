# reverse-lines

A Node.js program that writes the lines of a text file in reverse order,
preserving every byte of each line exactly.

Only the newline character (LF, U+000A) ends a line; carriage returns and
every other byte belong to their line and are kept as they are. A final
newline ends the last line rather than starting an extra empty one, a last
line without a newline gains one in the output, and an empty input produces
an empty output.

## Run

The program takes no arguments. It reads the single `<id>.in` file from
`/input` (or `$MAKEFUN_INPUT_DIR`) and writes the reversed lines to
`<id>.out` in `/output` (or `$MAKEFUN_OUTPUT_DIR`):

```
node main.ts
```

Requires Node.js 22 or later. No dependencies.
