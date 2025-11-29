import Product from '../models/Product.js';
import Category from '../models/Category.js';

// @desc    Get all products with filtering, sorting, and pagination
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.pageSize) || 12;
    const page = Number(req.query.pageNumber) || 1;

    // Build query object
    const query = {};

    // Search by name
    if (req.query.search) {
      query.name = { $regex: req.query.search, $options: 'i' };
    }

    // Filter by category
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Filter by brand
    if (req.query.brand) {
      query.brand = { $regex: req.query.brand, $options: 'i' };
    }

    // Filter by price range
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    // Filter by rating
    if (req.query.rating) {
      query.rating = { $gte: Number(req.query.rating) };
    }

    // Only show active products
    query.isActive = true;

    const count = await Product.countDocuments(query);

    // Build sort object
    let sort = {};
    if (req.query.sort) {
      const sortBy = req.query.sort;
      if (sortBy === 'price-asc') sort = { price: 1 };
      if (sortBy === 'price-desc') sort = { price: -1 };
      if (sortBy === 'rating') sort = { rating: -1 };
      if (sortBy === 'newest') sort = { createdAt: -1 };
      if (sortBy === 'popular') sort = { views: -1 };
    } else {
      sort = { createdAt: -1 };
    }

    const products = await Product.find(query)
      .populate('category', 'name slug')
      .sort(sort)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      success: true,
      data: products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true, isActive: true })
      .populate('category', 'name slug')
      .limit(8)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single product by ID or slug
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');

    if (product) {
      // Increment views
      product.views += 1;
      await product.save();

      res.json({
        success: true,
        data: product,
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create a product (Admin)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      images,
      category,
      brand,
      price,
      discount,
      description,
      specifications,
      stock,
      isFeatured,
    } = req.body;

    // Check if category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({
        success: false,
        message: 'Category not found',
      });
    }

    const product = await Product.create({
      name,
      images,
      category,
      brand,
      price,
      discount: discount || 0,
      description,
      specifications,
      stock,
      isFeatured: isFeatured || false,
    });

    res.status(201).json({
      success: true,
      data: product,
      message: 'Product created successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update a product (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      const {
        name,
        images,
        category,
        brand,
        price,
        discount,
        description,
        specifications,
        stock,
        isFeatured,
        isActive,
      } = req.body;

      product.name = name || product.name;
      product.images = images || product.images;
      product.category = category || product.category;
      product.brand = brand || product.brand;
      product.price = price !== undefined ? price : product.price;
      product.discount = discount !== undefined ? discount : product.discount;
      product.description = description || product.description;
      product.specifications = specifications || product.specifications;
      product.stock = stock !== undefined ? stock : product.stock;
      product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
      product.isActive = isActive !== undefined ? isActive : product.isActive;

      const updatedProduct = await product.save();

      res.json({
        success: true,
        data: updatedProduct,
        message: 'Product updated successfully',
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a product (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({
        success: true,
        message: 'Product deleted successfully',
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all brands
// @route   GET /api/products/brands/all
// @access  Public
export const getBrands = async (req, res) => {
  try {
    const brands = await Product.distinct('brand');
    res.json({
      success: true,
      data: brands.sort(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};