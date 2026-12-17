function calculateTotal(price, tax) {
    return price + price * tax;
}

let total = calculateTotal(100, 0.1)
// console.log(total);

let total_x = (price, tax) => {
    return price + price * tax;
};

// console.log(total_x(100, 0.1));


const cart = {
    taxRate: 0.1,
    applyTax(price) {
        return price + price * this.taxRate
    }
}

this.taxRate = 0.1
const cart2 = {
    taxRate: 0.9,
    tax: (price) => {
        return price + price * this.taxRate
    }
}

const cart3 = {
    taxRate: 0.5,
    taxAmount: function calculateTax(price) {return price + price * this.taxRate}
}

let result = setTimeout( () => {
    let itemPrice = cart.applyTax(100)
    console.log(itemPrice)
}, 0);

let result2 = setTimeout( () => {
    let itemPrice = cart2.tax(100)
    console.log(itemPrice)
}, 0);


let result3 = setTimeout( () => {
    let itemPrice = cart3.taxAmount(100)
    console.log(itemPrice)
}, 0);

const fn = cart3.taxAmount
console.log(fn(100))