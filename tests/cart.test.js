/*
2. Write Unit Tests:
○ Create a tests folder and add a file named cart.test.js.
○ Write tests for each method in the cart.js module, covering:
■ Positive Tests: Valid inputs producing expected results.
■ Negative Tests: Invalid inputs handled gracefully.
■ Edge Cases: Unusual or extreme values.
*/

const shoppingCart = require('../cart');

// Positive tests
describe("The addItem() function ", function(){

    test("Should add an item to the cart the number of times specified",
        function(){
            expect(shoppingCart.addItem([], 'milk', 2)).toStrictEqual(['milk', 'milk']);

        });
        
          test("Should return the same array if the quantity is lower than 0",
        function(){
            expect(shoppingCart.addItem([], 'milk', -1)).toStrictEqual([]);

        });

        test("Should return the same array if the quantity is 0",
        function(){
            expect(shoppingCart.addItem([], 'milk', 0)).toStrictEqual([]);

        });
        
    });

   

    describe("The removeItem() function ", function(){

    test("Should remove the specified item from the cart",
        function(){
            expect(shoppingCart.removeItem(['milk', 'eggs', 'bacon'], 'eggs')).toStrictEqual(['milk', 'bacon']);

        });
        
        test("Should return the same array if the value to remove is not found",
        function(){
            expect(shoppingCart.removeItem(['milk', 'eggs', 'bacon'], 'bread')).toStrictEqual(['milk','eggs', 'bacon']);

        });

        
    });



    describe("The getTotalItems() function", function(){

    
        test("Should tell the number of items in the cart",
        function(){
            expect(shoppingCart.getTotalItems(['milk', 'eggs', 'bacon'])).toStrictEqual(3);

        });
        
        test("Should return 0 if the cart is empty",
        function(){
            expect(shoppingCart.getTotalItems([])).toStrictEqual(0);

        });
        test("Should tell the number of items in the cart",
        function(){
            expect(shoppingCart.getTotalItems([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])).toStrictEqual(25);

        });
    });

// describe("hello", function() {

//    test("should return a custom message when name is specified",
// function() {
//        expect(hello("Jest")).toBe("Hello, Jest!");
//    });

//    test("should return a general greeting when name is not specified",
// function() {
//        expect(hello()).toBe("Hello, World!");
//    });

// });



// function countVowels(str){
//     let num = 0;
//     for(let i = 0; i < str.length; i++){
//         if (str[i].toLowerCase() === 'a' ||
//         str[i].toLowerCase() === 'e' ||
//         str[i].toLowerCase() === 'i' ||
//         str[i].toLowerCase() === 'o' ||
//         str[i].toLowerCase() === 'u' ||
//         str[i].toLowerCase() === 'y')
//         num++;
//     }
//     return num
// }
// console.log(countVowels(my));
