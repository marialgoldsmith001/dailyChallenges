const squareRoot = (radicand) => {
  if (radicand > 0) {
    let guess = Math.random(0, radicand/2);
    while (radicand / guess != Math.sqrt(radicand)) {
      guess = (guess + radicand / guess) / 2;
    }
    return guess
  }
  else if (radicand < 0) {
    return NaN
  }
  return radicand
}

module.exports = squareRoot
