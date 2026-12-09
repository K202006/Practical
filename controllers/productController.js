const Product = require("../models/Product");

// @desc Add new product
exports.addProduct = async(req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// @desc Get all products
exports.getAllProducts = async(req, res) => {
    try {
        const { search } = req.query;

        let query = {};

        // Search by name (case-insensitive)
        if (search) {
            query.productName = { $regex: search, $options: "i" };
        }

        const products = await Product.find(query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc Get product by ID
exports.getProductById = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc Update quantity & price
exports.updateProduct = async(req, res) => {
    try {
        const { quantity, price } = req.body;

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (quantity !== undefined) product.quantity = quantity;
        if (price !== undefined) product.price = price;

        await product.save();

        res.json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// @desc Delete product
exports.deleteProduct = async(req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// @desc Low stock products (quantity < 5)
exports.getLowStockProducts = async(req, res) => {
    try {
        const products = await Product.find({ quantity: { $lt: 5 } });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};