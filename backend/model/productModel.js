import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "please enter product name"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "please enter product description"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "please enter product price"],
    MaxLength: [7, "price must be less than 7 characters"],
  },
  rating: {
    type: Number,
    default: 0,
  },
  image: [
    {
      public_id: {
        type: String,
        required: [true, "please enter product image"],
      },
      url: {
        type: String,
        required: [true, "please enter product image"],
      },
    },
  ],
  category: {
    type: String,
    required: [true, "please enter product category"],
  },
  stock: {
    type: Number,
    required: [true, "please enter product stock"],
    MaxLength: [4, "stock must be less than 4 characters"],
    default: 1,
  },
  reviews: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      rating: {
        type: Number,
        required: [true, "please enter rating"],
        min: 1,
        max: 5,
      },
      comment: {
        type: String,
        required: [true, "please enter comment"],
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

const Product = mongoose.model("Product", productSchema);

export default Product;
