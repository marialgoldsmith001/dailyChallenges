function BracketCombinations(num) { 
  let brackets = '';
  let possibilities = [];

  //possibilities.push(bracketArray.join);
  // bracketArray.forEach((bracketPair, index) => {
    for(i = num-1; i>0; i--){
      let count = (num+1) - i;
      let newPossibility = '';
      for(n=0; n<count; n++){
        newPossibility = newPossibility + '(';
      }
      for(n=0; n<count; n++){
        newPossibility = newPossibility + ')';
      }
      for(n=((num * 2) - newPossibility.length)/2; n>0; n--){
        newPossibility = newPossibility + '()'
      }
      console.log(newPossibility);
    }
  //});

  return num; 

}

function bracketPair(amount){
  let builder = '';
  for(i=0; i< amount; i++){
    builder = builder + '()';
  }
  return builder
}

function openBracket(amount){
  let builder = '';
  for(i=0; i< amount; i++){
    builder = builder + '(';
  }
  return builder
}

function closeBracket(amount){
  let builder = '';
  for(i=0; i< amount; i++){
    builder = builder + ')';
  }
  return builder
}
   
// keep this function call here 
console.log(BracketCombinations(readline()));