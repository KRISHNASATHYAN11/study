// to find the sum in array

// [1, 10, 15, 14, 10, 14, 18];

let numArray = [1, 10, 15, 14, 10, 14, 18];
// sum store cheyan

let sum = 0;
// length kandupidikum

let length = numArray.length;
// loop

for (i = 0; i <= length - 1; i++) {
  sum = sum + numArray[i];
}

console.log(sum);

// find the largest

let largest = 0;

for (i = 0; i <= length - 1; i++) {
  if (numArray[i] > largest) {
    largest = numArray[i];
  }
}

console.log(largest);


// find the smallest

let smallest = 1;

// zero vech compare cheyan kazhiyilla so first num in array kodukkum

for (i = 0; i <= length - 1; i++) {
  if (numArray[i] < smallest) {
    smallest = numArray[i];
  }
}

console.log(smallest);

