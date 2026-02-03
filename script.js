let output = document.getElementById("output");
function incrementByOne() {
  let count = 0; //declaring this in the scope of each function did fix the constant need to refresh
  let arr1 = [count];
  do {
    count++;
    console.log(count);
    arr1.push(count);
  } while (count < 100);

  console.log(arr1);
  output.innerHTML = arr1; //works fine, I just need to modify the format so it's appealing
}

function incrementByTwo() {
  let count = 0;
  let arr2 = [count];
  do {
    count += 2;
    console.log(count);
    arr2.push(count);
  } while (count < 100);
  console.log(arr2);
  output.innerHTML = arr2;
}
function incrementByFour() {
  let count = 0;
  let arr3 = [count];
  do {
    count += 4;
    console.log(count);
    arr3.push(count);
  } while (count < 100);
  console.log(arr3);
  output.innerHTML = arr3;
}
function incrementByFive() {
  let count = 0;
  let arr4 = [count];
  do {
    count += 5;
    console.log(count);
    arr4.push(count);
  } while (count < 100);
  console.log(arr4);
  output.innerHTML = arr4;
}
function incrementByTen() {
  let count = 0;
  let arr5 = [count];
  do {
    count += 10;
    console.log(count);
    arr5.push(count);
  } while (count < 100);
  console.log(arr5);
  output.innerHTML = arr5;
}
function incrementByTwenty() {
  let count = 0;
  let arr6 = [count];
  do {
    count += 20;
    console.log(count);
    arr6.push(count);
  } while (count < 100);
  console.log(arr6);
  output.innerHTML = arr6;
}
function incrementByTwentyFive() {
  let count = 0;
  let arr7 = [count];
  do {
    count += 25;
    console.log(count);
    arr7.push(count);
  } while (count < 100);
  console.log(arr7);
  output.innerHTML = arr7;
}
function incrementByFifty() {
  let count = 0;
  let arr8 = [count];
  do {
    count += 50;
    console.log(count);
    arr8.push(count);
  } while (count < 100);
  console.log(arr8);
  output.innerHTML = arr8;
}
//thought maybe a select input would look better and be more concise than buttons but it wouldn't respond onclick. Decided to make buttons work
