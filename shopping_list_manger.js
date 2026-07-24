// The shopping list array
let shoppingList = ["Apples", "Milk", "Bread", "Eggs", "Cake"];

//now I create a function to display the shopping list
function displayitems() {
    for (let i = 0; i < shoppingList.length; i++) 
    console.log(shoppingList[i]);
}

//Add an item to the shopping list
function addItem(item) {
    shoppingList.push(item);
    console.log(`${item} has been added to the shopping list.`);
}

//Remove an item from the shopping list
function removeItem(item) {
    const index = shoppingList.indexOf(item);
    if (index > -1) {
        shoppingList.splice(index, 1);
        console.log(`${item} has been removed from the shopping list.`);
    } else {
        console.log(`${item} is not in the shopping list.`);
    }
}
 //search for an item in the shopping list
function searchItem(item) {
    if (shoppingList.includes(item)) {
        console.log(`${item} is in the shopping list.`);
    } else {
        console.log(`${item} is not in the shopping list.`);
    }
}   

//count the number of items in the shopping list
function countItems() {
    console.log(` ${shoppingList.length} items in total.`);
}   

// Created a priority list function for the first 3 items in the shopping list
function getPriorityList() {
    const priorityList = shoppingList.slice(0, 3);
    console.log("Priority List(First 3 items)");
    console.log(priorityList);
    return priorityList; 
}


//The Demo

displayitems() //for displaying the shopping list
addItem("Juice") //for adding an item to the shopping list
removeItem("Milk") //for removing an item from the shopping list   
searchItem("Bread") //for searching an item in the shopping list
searchItem("Pawpaw") //for searching an item in the shopping list
countItems() //for counting the number of items in the shopping list
getPriorityList() //for getting the priority list of the first 3 items in the shopping list 
