const diff = (newCode, oldCode) => {
  let diff = [];
  let taken = [];
  let added = [];
  let arrayNewCode = Object.entries(newCode);
  console.log(arrayNewCode);
  let arrayOldCode = Object.entries(oldCode);
  console.log(arrayOldCode);
  
  arrayOldCode.forEach((value, index) => {
    console.log('*****index: ' + index + 'value: ' + value);
    
    if (value.toString() !== arrayNewCode[index].toString()) {
      console.log('evaluating ' + value + ' and ' + arrayNewCode[index]);
      let keyValue = value.toString().split(',');
      taken.push('-');
      taken.push(keyValue[0]);
      taken.push(parseInt(keyValue[1]));
      keyValue = arrayNewCode[index].toString().split(",");
      added.push('+');
      added.push(keyValue[0]);
      added.push(parseInt(keyValue[1]));
      diff.push(taken);
      diff.push(added);
    }
  })
  return diff;
}

module.exports = diff
