/*
1. addItem(cart, item, quantity): Adds an item to the cart.
2. removeItem(cart, item): Removes an item from the cart.
3. getTotalItems(cart): Returns the total number of items in the cart.

1. Define the Module:
○ Create a file named cart.js and define the required methods.
○ Export the methods using module.exports.
*/



function addItem(cart, item, quantity){
    try{
    if (quantity >= 1){
        for (i = 0; i < quantity; i++){
            cart.push(item);
        }
    } else throw new Error("Quantity must be greater than 0."); // Throws error, not a part of try/catch block
} catch(err){
    console.log("Error: ", err.message)
} finally{
    return cart;
}
        
   
}

// addItem(cart, 'milk', 1);
// addItem(cart, 'eggs', 1);
// addItem(cart, 'bread', 2);
// console.log(cart);



function removeItem(cart, item){
   
    let indexToRemove = cart.indexOf(item);
     try{
    if (indexToRemove > -1){
        cart.splice(indexToRemove, 1);
    } else throw new Error("Item is not in cart");
    
} catch(err){
    console.log('Error, ', err.message);
} finally {
    return cart;
}
}

let cart = [1,2,3,4,5];
removeItem(cart, 7);
console.log(cart);

// removeItem(cart, 'bread');
// console.log(cart);

function getTotalItems(cart){
    return cart.length;
}

module.exports = {addItem, removeItem, getTotalItems};

