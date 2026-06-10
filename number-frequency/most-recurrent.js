const mostRecurrent = (set) => {
  let number = 0;
  let ocur = 0;
  let newArray = [];
  set.forEach((item, index) => {
    console.log('evaluating: ' + item)
    newArray = set.filter(value => value === item)
    console.log('new array is: ' + newArray)
    if (newArray.length > ocur) {
      ocur = newArray.length;
      number = item
      console.log('ocur is now: ' + ocur + ' With item: ' + number)
    }
  })

  return number
}

module.exports = mostRecurrent
