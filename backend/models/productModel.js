import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    condition: {
      type: String,
      enum: [
        'Never Worn',
        'Factory Sealed',
        'Mint Condition',
        'Certified Authentic',
      ],
      default: 'Excellent Condition',
    },
    status: {
      type: String,
      enum: ['Available', 'Reserved', 'Sold'],
      default: 'Available',
    },
    reference: {
      type: String,
      trim: true,
    },
    specifications: {
      year: Number,
      material: String,
      caseSize: String,
      movement: String,
      documents: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
