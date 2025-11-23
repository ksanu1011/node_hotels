console.log('notes.js file is loaded');
var age = 25
var addNumber = function(a, b) {
  return a + b
}

console.log('Age inside notes.js:', age);

module.exports = {
  age,
  addNumber
}