// =============================================================
// D3 SCALES — convert VC percentages into visual constraints
// =============================================================

// These ranges are purely artistic — you will tune them later.

// Branching: how many splits a vine or stem can have
const branchScale = d3.scaleLinear()
  .domain([0, 1])        // 0% to 100% funding share
  .range([1, 10]);       // 1 = minimal, 10 = lush branching

// Depth: recursion depth of vines, tree-like structures
const depthScale = d3.scaleLinear()
  .domain([0, 1])
  .range([2, 8]);

// Color diversity: max color variation allowed
const colorScale = d3.scaleLinear()
  .domain([0, 1])
  .range([60, 255]);     // dark + constrained → rich & bright

// Mutation / randomness (organic feel)
const mutationScale = d3.scaleLinear()
  .domain([0, 1])
  .range([0.01, 0.4]);

// Growth speed (animation speed, generative rate)
const growthScale = d3.scaleLinear()
  .domain([0, 1])
  .range([0.2, 1.8]);

// =============================================================
// FINAL CONSTRAINT OBJECTS
// =============================================================

const majorityConstraints = {
  label: "Majority (placeholder data)",
  vcValue: vcData.majority,
  branching: branchScale(vcData.majority),
  maxDepth: depthScale(vcData.majority),
  colorRange: colorScale(vcData.majority),
  mutationRate: mutationScale(vcData.majority),
  growthSpeed: growthScale(vcData.majority)
};

const minorityConstraints = {
  label: "Minority (placeholder data)",
  vcValue: vcData.minority,
  branching: branchScale(vcData.minority),
  maxDepth: depthScale(vcData.minority),
  colorRange: colorScale(vcData.minority),
  mutationRate: mutationScale(vcData.minority),
  growthSpeed: growthScale(vcData.minority)
};

// Debug so you can see values in the console
console.log("Majority constraints:", majorityConstraints);
console.log("Minority constraints:", minorityConstraints);

