const express = require('express');
const router = express.Router();
const {
  getALLProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController.js');

router.get('/', getALLProducts);
// get one product
router.get('/:id', getProduct);
// create product
router.post('/', createProduct);
// update product
router.put('/:id', updateProduct);
// delete productt
router.delete('/:id', deleteProduct);
module.exports = router;
