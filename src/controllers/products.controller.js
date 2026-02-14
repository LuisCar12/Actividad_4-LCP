const Product = require('../models/Product');

exports.getAll = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.getById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Producto inexistente" }); // Error 404 esperado
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: "Producto inexistente" });
  }
};

exports.create = async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.status(201).json(newProduct);
};

exports.update = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Producto inexistente" });

    if (req.user.role === 'user') {
      // El USER solo actualiza stock [cite: 102]
      if (req.body.name || req.body.price) {
        return res.status(403).json({ message: "User no puede modificar precio o nombre" });
      }
      product.stock = req.body.stock;
    } else {
      // El ADMIN modifica todo [cite: 112]
      product.name = req.body.name || product.name;
      product.price = req.body.price || product.price;
      product.stock = req.body.stock || product.stock;
    }

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar" });
  }
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Producto eliminado" });
};