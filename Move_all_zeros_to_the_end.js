// Move all zeros to the end.
// function moveAllzeros(arr) {
//   let start = 0;
//   let end=arr.length-1
//   while (start < end) {
//     if (arr[start] == 0) {
//       let temp = arr[start];
//       arr[start] = arr[end];
//       arr[end] = temp;
//     }
//     start++;
//     end--;
//   }
//   start=0
//   while (start <=end) {
//       let temp = arr[start];
//       arr[start] = arr[end];
//       arr[end] = temp;

//     start++;
//     end--;
//   }
//   return arr
// }

// function moveAllzeros(arr) {
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] != 0) {
//       newArr.push(arr[i]);
//     }
//   }
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == 0) {
//       newArr.push(arr[i]);
//     }
//   }
//   return newArr;
// }
// console.log(moveAllzeros([0, 0, 0, 0, 0, 78, 90, 5, 6, 0, 7, 89]));
function moveAllZeros(arr) {
    let j = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            j++;
        }
    }

    return arr;
}


console.log(moveAllZeros([10, 0, 21, 0, 90, 78, 90, 5, 6, 7, 89,0]));