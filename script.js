let count = 0;
let output = document.getElementById("output");
function incrementByOne() {
  do {
    count++;
    console.log(count);
    //output.innerHTML = `${count}`; curiously, this crashes the program. Try using appendChild instead. It's possible that innerHTML replaces each number as the loop adds them and therefore struggles outputting them all.
  } while (count < 100);
}

function incrementByTwo() {
  do {
    count += 2;
    console.log(count);
  } while (count < 100);
}
function incrementByFour() {
  do {
    count += 4;
    console.log(count);
  } while (count < 100);
}
function incrementByFive() {
  do {
    count += 5;
    console.log(count);
  } while (count < 100);
}
function incrementByTen() {
  do {
    count += 10;
    console.log(count);
  } while (count < 100);
}
function incrementByTwenty() {
  do {
    count += 20;
    console.log(count);
  } while (count < 100);
}
function incrementByTwentyFive() {
  do {
    count += 25;
    console.log(count);
  } while (count < 100);
}
function incrementByFifty() {
  do {
    count += 25;
    console.log(count);
  } while (count < 100);
}
//works as should but needs constant refresh
//ideally, you would want to be able to click willy-nilly without needing to refresh the page each time but As it is now, clicking one button after another adds 1 more instance but of the latter button and we don't want that. FIX IT!
//Try declaring count as a block variable in each function (for the refresh issue) and storing each outcome in an array using the push method before injecting it in HTML (for the innerHTML issue)
