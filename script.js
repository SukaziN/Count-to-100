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
  do {
    count += 2;
    console.log(count);
  } while (count < 100);
}
function incrementByFour() {
  let count = 0;
  do {
    count += 4;
    console.log(count);
  } while (count < 100);
}
function incrementByFive() {
  let count = 0;
  do {
    count += 5;
    console.log(count);
  } while (count < 100);
}
function incrementByTen() {
  let count = 0;
  do {
    count += 10;
    console.log(count);
  } while (count < 100);
}
function incrementByTwenty() {
  let count = 0;
  do {
    count += 20;
    console.log(count);
  } while (count < 100);
}
function incrementByTwentyFive() {
  let count = 0;
  do {
    count += 25;
    console.log(count);
  } while (count < 100);
}
function incrementByFifty() {
  let count = 0;
  do {
    count += 50;
    console.log(count);
  } while (count < 100);
}
//works as should but needs constant refresh
//ideally, you would want to be able to click willy-nilly without needing to refresh the page each time but As it is now, clicking one button after another adds 1 more instance but of the latter button and we don't want that. FIX IT!
//Try declaring count as a block variable in each function (for the refresh issue) and storing each outcome in an array using the push method before injecting it in HTML (for the innerHTML issue)
