function checkCoupon() {

    let coupon =
        document.getElementById("coupon")
        .value
        .toUpperCase();

    let result =
        document.getElementById("result");

    if (coupon === "SAVE10") {
        result.innerHTML =
            "✅ 10% Discount Applied!";
        result.style.color = "green";
    }

    else if (coupon === "SAVE20") {
        result.innerHTML =
            "✅ 20% Discount Applied!";
        result.style.color = "green";
    }

    else if (coupon === "FREESHIP") {
        result.innerHTML =
            "✅ Free Shipping Applied!";
        result.style.color = "green";
    }

    else {
        result.innerHTML =
            "❌ Invalid Coupon Code!";
        result.style.color = "red";
    }
}
