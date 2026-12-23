// node scripts/home_estimate_test.js
const assert = require("node:assert");
const { estimateWeeks, planDays } = require("../assets/js/home.js");

// Expected values worked out from the app's formula: ceil(10 * assist / (days / 3)).
const expected = { 2: [14, 15], 3: [9, 10], 4: [7, 8], 5: [6, 6] };
for (const [days, [band, none]] of Object.entries(expected)) {
  assert.equal(estimateWeeks(+days, "Band"), band);
  assert.equal(estimateWeeks(+days, "Machine"), band);
  assert.equal(estimateWeeks(+days, "None"), none);
  // every start weekday, across a year end and both clock changes
  for (let n = 0; n < 370; n++) {
    const start = new Date(2026, 11, 1 + n);
    const cells = planDays(start, band, +days);
    assert.equal(cells.length % 7, 0);
    assert.equal(cells[0].date.getDay(), 1);
    assert.equal(cells.filter((c) => c.kind === "on").length, band * days);
    const goal = cells.filter((c) => c.kind === "goal");
    assert.equal(goal.length, 1);
    assert.equal(goal[0].date.getDay(), start.getDay());
  }
}
console.log("ok");
