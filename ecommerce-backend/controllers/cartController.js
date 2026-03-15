const Cart = require("../models/Cart");

// ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cartItem = await Cart.create({
      user: req.user._id,
      product: productId,
      quantity,
    });

    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET USER CART
exports.getCart = async (req, res) => {
  const cart = await Cart.find({ user: req.user._id }).populate("product");

  res.json(cart);
};

// REMOVE FROM CART
exports.removeFromCart = async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);

  res.json({ message: "Item removed from cart" });
};
