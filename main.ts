// Reverse the lines of a file, byte for byte.
//
// The grader starts this program with no arguments. The single input file
// is <id>.in in the input directory (/input, or $MAKEFUN_INPUT_DIR when
// grade-local runs outside a container); the answer goes to <id>.out in
// the output directory (/output, or $MAKEFUN_OUTPUT_DIR).
//
// Only LF (byte 0x0A) ends a line. Every other byte -- CR, NUL, control
// characters, the bytes of a U+FEFF, multi-byte UTF-8 sequences -- is
// part of its line and is copied unchanged, so the file is handled as
// raw bytes and never decoded as text.
//
// A trailing LF ends the last line; it does not start an extra empty
// line. A last line without a trailing LF is still a line and gains an
// LF in the output. An empty input produces an empty output file.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error("no .in file in input directory");
}
const id = inputName.slice(0, -".in".length);

const data = readFileSync(join(inputDir, inputName));

let answer;
if (data.length === 0) {
  answer = data;
} else {
  const endsWithLf = data[data.length - 1] === LF;

  // Byte offset where each line starts. A start is recorded after every
  // LF that is not the file's last byte, so the empty piece that would
  // follow a final LF is never counted as a line.
  const starts = [0];
  let pos = data.indexOf(LF, 0);
  while (pos !== -1) {
    const next = pos + 1;
    if (next < data.length) {
      starts.push(next);
    }
    pos = data.indexOf(LF, next);
  }

  // The answer is the same length as the input, plus one LF when the
  // input's last line had none.
  answer = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));

  let outPos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    // The line runs up to (not including) its LF: the byte before the
    // next line's start, or the end of the file for the last line.
    let end;
    if (i + 1 < starts.length) {
      end = starts[i + 1] - 1;
    } else {
      end = endsWithLf ? data.length - 1 : data.length;
    }
    if (end > start) {
      data.copy(answer, outPos, start, end);
      outPos += end - start;
    }
    answer[outPos] = LF;
    outPos += 1;
  }
}

function writeAnswer(): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, id + ".out"), answer);
}

writeAnswer();
