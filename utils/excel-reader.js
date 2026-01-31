const xlsx = require('xlsx');

/**
 * Reads test cases from Excel file
 * @param {string} filePath - Path to the Excel file
 * @returns {Array} Array of test case objects
 */
function readTestCases(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet);
  return data;
}

/**
 * Filters test cases by type (positive or negative)
 * @param {Array} testCases - All test cases
 * @param {string} type - 'positive' or 'negative'
 * @returns {Array} Filtered test cases
 */
function filterTestCasesByType(testCases, type) {
  if (type === 'positive') {
    return testCases.filter(tc => tc['TC ID'] && tc['TC ID'].startsWith('Pos_'));
  } else if (type === 'negative') {
    return testCases.filter(tc => tc['TC ID'] && tc['TC ID'].startsWith('Neg_'));
  }
  return testCases;
}

/**
 * Gets all test cases
 * @returns {Array} All test cases
 */
function getAllTestCases() {
  return readTestCases('IT23228894.xlsx');
}

/**
 * Gets positive test cases
 * @returns {Array} Positive test cases
 */
function getPositiveTestCases() {
  const allCases = getAllTestCases();
  return filterTestCasesByType(allCases, 'positive');
}

/**
 * Gets negative test cases
 * @returns {Array} Negative test cases
 */
function getNegativeTestCases() {
  const allCases = getAllTestCases();
  return filterTestCasesByType(allCases, 'negative');
}

module.exports = {
  readTestCases,
  filterTestCasesByType,
  getAllTestCases,
  getPositiveTestCases,
  getNegativeTestCases
};
