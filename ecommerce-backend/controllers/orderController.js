const Order = require("../models/Order");
const Cart = require("../models/Cart");

// CREATE ORDER (Checkout)
exports.createOrder = async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.user._id }).populate(
      "product",
    );

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalPrice = 0;

    const products = cartItems.map((item) => {
      totalPrice += item.product.price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
      };
    });

    const order = await Order.create({
      user: req.user._id,
      products,
      totalPrice,
    });

    // clear cart after order
    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET USER ORDERS
exports.getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate(
    "products.product",
  );

  res.json(orders);
};
