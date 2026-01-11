import product from '../models/productModel.js';

export const getALLProducts = async (req, res, next) => {
  try {
    const items = await product.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.log('Error:', err);
    next(err);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const item = await product.findById(req.params.id);
    if (!item) {
      res.status(404).send({ message: 'product not found' });
    } else {
      res.json(item);
    }
  } catch (err) {
    console.log('error', err);
    next(err);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      model,
      price,
      image,
      description,
      stock,
      condition,
      reference,
      status,
      specifications,
    } = req.body;

    const item = await product.create({
      name,
      model,
      price,
      image,
      description,
      stock,
      condition,
      reference,
      status,
      specifications,
    });
    res.status(201).json(item);
  } catch (err) {
    console.log('Error: ', err);
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const {
      name,
      model,
      price,
      image,
      description,
      stock,
      condition,
      reference,
      status,
      specifications,
    } = req.body;

    const item = await product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        model,
        price,
        image,
        description,
        stock,
        condition,
        reference,
        status,
        specifications,
      },
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: 'Product not found' });
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const item = await product.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).send({ message: 'Product not found' });
    } else {
      res.json({
        message: 'Product deleted successfully',
      });
    }
  } catch (err) {
    console.log('Error: ', err);
    next(err);
  }
};
