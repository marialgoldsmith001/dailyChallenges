function TreeConstructor(strArr) {
  let childArray = [];
  let parentArray = [];

  strArr.forEach((pair) => {
    let cleanPair = pair.substring(1, 4).split(",");
    childArray.push(cleanPair[0]);
    parentArray.push(cleanPair[1])
  })

  const totalParentDuplicates = parentArray.length - new Set(parentArray).size;
  const totalChildDuplicates = childArray.length - new Set(childArray).size;

  return (totalParentDuplicates > 1 || totalChildDuplicates > 0) ? false : true; 
}
   
// keep this function call here 
console.log(TreeConstructor(readline()));