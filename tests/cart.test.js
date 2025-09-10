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
describe("Positive tests on cart", function(){

    test("Should add an item to the cart the number of times specified",
        function(){
            expect(shoppingCart.addItem([], 'milk', 2)).toStrictEqual(['milk', 'milk']);

        });
        
        test("Should remove the specified item from the cart",
        function(){
            expect(shoppingCart.removeItem(['milk', 'eggs', 'bacon'], 'eggs')).toStrictEqual(['milk', 'bacon']);

        });

        test("Should tell the number of items in the cart",
        function(){
            expect(shoppingCart.getTotalItems(['milk', 'eggs', 'bacon'])).toStrictEqual(3);

        });
    });

    // Negative tests

    describe("Negative tests on cart", function(){

    test("Should return an empty array",
        function(){
            expect(shoppingCart.addItem([], 'milk', 0)).toStrictEqual([]);

        });
        
        test("Should return the same array if the value to remove is not found",
        function(){
            expect(shoppingCart.removeItem(['milk', 'eggs', 'bacon'], 'bread')).toStrictEqual(['milk','eggs', 'bacon']);

        });

        test("Should tell the number of items in the cart",
        function(){
            expect(shoppingCart.getTotalItems(['milk', 'eggs', 'bacon'])).toStrictEqual(3);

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