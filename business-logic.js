function calculateAmount(price, quantity) {
    return price * quantity;
}

function calculateCartTotal(amounts) {
    return amounts.reduce((a, b) => a + b, 0);
}

function calculateDiscount(subtotal) {
    return subtotal >= 500 ? subtotal * 0.10 : 0;
}

function calculateFinalPayable(subtotal) {
    return subtotal - calculateDiscount(subtotal);
}

if (typeof module !== "undefined") {
module.exports = {
calculateAmount,
calculateCartTotal,
calculateDiscount,
calculateFinalPayable
};
}