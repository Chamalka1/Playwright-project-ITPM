/**
 * Quick test script to verify the setup and read test cases
 */
const { getPositiveTestCases, getNegativeTestCases, getAllTestCases } = require('./utils/excel-reader');

console.log('=== Test Case Summary ===\n');

const allCases = getAllTestCases();
const positiveCases = getPositiveTestCases();
const negativeCases = getNegativeTestCases();

console.log(`Total test cases: ${allCases.length}`);
console.log(`Positive test cases: ${positiveCases.length}`);
console.log(`Negative test cases: ${negativeCases.length}\n`);

console.log('=== Sample Positive Test Case ===');
if (positiveCases.length > 0) {
  const sample = positiveCases[0];
  console.log(`ID: ${sample['TC ID']}`);
  console.log(`Name: ${sample['Test case name']}`);
  console.log(`Input: ${sample['Input']}`);
  console.log(`Expected: ${sample['Expected output']}`);
}

console.log('\n=== Sample Negative Test Case ===');
if (negativeCases.length > 0) {
  const sample = negativeCases[0];
  console.log(`ID: ${sample['TC ID']}`);
  console.log(`Name: ${sample['Test case name']}`);
  console.log(`Input: ${sample['Input']?.substring(0, 100)}...`);
  console.log(`Issue: ${sample['Accuracy justification/ Description of issue type']?.substring(0, 100)}...`);
}

console.log('\n✅ Test case reading successful!');
console.log('Run "npm test" to execute all tests.');
