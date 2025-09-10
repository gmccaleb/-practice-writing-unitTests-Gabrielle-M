/*
1. addItem(cart, item, quantity): Adds an item to the cart.
2. removeItem(cart, item): Removes an item from the cart.
3. getTotalItems(cart): Returns the total number of items in the cart.

1. Define the Module:
○ Create a file named cart.js and define the required methods.
○ Export the methods using module.exports.
*/

let cart = [2,5,6,3,4,8]

function addItem(cart, item, quantity){
    cart.push(item); 
    if (quantity > 1)
        for (i = 1; i < quantity; i++){
            cart.push(item);
    }
}

addItem(cart, 7, 5);
console.log(cart);



function removeItem(cart, item){
    let indexToRemove = cart.indexOf(item);
    if (indexToRemove > -1){
        cart.splice(indexToRemove, 1);
    }
}

function getTotalItems(cart){
    return cart.length;
}

module.exports = {addItem, removeItem, getTotalItems};