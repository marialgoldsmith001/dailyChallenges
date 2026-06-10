const parensAreBalanced = (input) => {
  let parenthesisForward = 0;
  let parenthesisBackward = 0;
  let bracketsForward = 0;
  let bracketsBackward = 0;
  let doodleForward = 0;
  let doodleBackward = 0;
  console.log("got the input: " + input)
  for (i=0; i<input.length; i++) {
    if (input[i] === '(') {parenthesisForward++}
    if (input[i] === ')') {parenthesisBackward++}
    if (input[i] === '[') {bracketsForward++}
    if (input[i] === ']') {bracketsBackward++}
    if (input[i] === '{') {doodleForward++}
    if (input[i] === '}') {doodleBackward++}
    console.log("character: " + input[i])
  }
  console.log("pForward: " + parenthesisForward)
  console.log("pBack: " + parenthesisBackward)
  console.log("bForward: " + bracketsForward)
  console.log("bBackward: " + bracketsBackward)
  console.log("dForward: " + doodleForward)
  console.log("dBackward: " + doodleBackward)
  if (parenthesisBackward == parenthesisForward && bracketsForward == bracketsBackward && doodleForward == doodleBackward){
    return true
  }
  return false
  
}


module.exports = parensAreBalanced
