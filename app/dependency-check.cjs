"use strict";

const isNumber = require("is-number");

if (!isNumber(42) || !isNumber("42") || isNumber("phaseforge")) {
  throw new Error("is-number did not satisfy the approved dependency check");
}

process.stdout.write("phaseforge locked dependency test: PASS\n");
