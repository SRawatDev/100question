// Find the second largest element

const secondMax = (arr) => {
  let max = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      second = max;
      max = arr[i];
    } else if (arr[i] > second && second != max) {
      second = arr[i];
    }
  }
  return second;
};
console.log(secondMax([12, 5, 678, 456, 45, 78, 90, 0]));
