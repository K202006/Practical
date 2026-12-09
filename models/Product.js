const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,
        trim: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: [0, "Quantity cannot be negative"],
    },
    price: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
    },
    supplier: {
        type: String,
        default: "",
    },
    inStock: {
        type: Boolean,
        default: true,
    },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);