import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import connectDB from '../config/db.js';

dotenv.config();

// Sample Categories
const categories = [
  {
    name: 'Laptop',
    description: 'High-performance laptops for gaming, business, and personal use',
    image: 'https://via.placeholder.com/300x200?text=Laptop',
  },
  {
    name: 'Monitor',
    description: 'Professional and gaming monitors with high refresh rates',
    image: 'https://via.placeholder.com/300x200?text=Monitor',
  },
  {
    name: 'Processor',
    description: 'Latest generation processors from Intel and AMD',
    image: 'https://via.placeholder.com/300x200?text=Processor',
  },
  {
    name: 'Mouse',
    description: 'Gaming and professional mice with precision',
    image: 'https://via.placeholder.com/300x200?text=Mouse',
  },
  {
    name: 'Keyboard',
    description: 'Mechanical and membrane keyboards for all needs',
    image: 'https://via.placeholder.com/300x200?text=Keyboard',
  },
  {
    name: 'PC',
    description: 'Custom-built and pre-built desktop computers',
    image: 'https://via.placeholder.com/300x200?text=PC',
  },
  {
    name: 'CC Camera',
    description: 'Security cameras and surveillance systems',
    image: 'https://via.placeholder.com/300x200?text=CC+Camera',
  },
  {
    name: 'Speakers',
    description: 'High-quality speakers for music and gaming',
    image: 'https://via.placeholder.com/300x200?text=Speakers',
  },
  {
    name: 'PC Accessories',
    description: 'Essential accessories for your computer setup',
    image: 'https://via.placeholder.com/300x200?text=Accessories',
  },
];

// Sample Admin User
const adminUser = {
  name: 'Admin User',
  email: 'admin@computershop.com',
  password: 'admin123',
  role: 'admin',
  phone: '+8801234567890',
  address: {
    street: '123 Admin Street',
    city: 'Dhaka',
    state: 'Dhaka',
    zipCode: '1205',
    country: 'Bangladesh',
  },
};

// Sample Regular User
const regularUser = {
  name: 'John Doe',
  email: 'user@example.com',
  password: 'user123',
  role: 'user',
  phone: '+8801987654321',
  address: {
    street: '456 User Avenue',
    city: 'Dhaka',
    state: 'Dhaka',
    zipCode: '1206',
    country: 'Bangladesh',
  },
};

// Function to generate sample products
const generateProducts = (categoryIds) => [
  // Laptops
  {
    name: 'MSI GF63 Thin Gaming Laptop',
    images: ['https://via.placeholder.com/500x500?text=MSI+GF63'],
    category: categoryIds[0],
    brand: 'MSI',
    price: 82000,
    discount: 10,
    description: 'Powerful gaming laptop with Intel Core i5 processor and NVIDIA GTX 1650 graphics',
    specifications: [
      { key: 'Processor', value: 'Intel Core i5-11400H' },
      { key: 'RAM', value: '8GB DDR4' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Graphics', value: 'NVIDIA GTX 1650 4GB' },
      { key: 'Display', value: '15.6" FHD 144Hz' },
    ],
    stock: 15,
    isFeatured: true,
  },
  {
    name: 'ASUS TUF Gaming F15',
    images: ['https://via.placeholder.com/500x500?text=ASUS+TUF'],
    category: categoryIds[0],
    brand: 'ASUS',
    price: 95000,
    discount: 5,
    description: 'Military-grade durability meets gaming performance',
    specifications: [
      { key: 'Processor', value: 'Intel Core i7-11800H' },
      { key: 'RAM', value: '16GB DDR4' },
      { key: 'Storage', value: '512GB NVMe SSD' },
      { key: 'Graphics', value: 'NVIDIA RTX 3050 4GB' },
      { key: 'Display', value: '15.6" FHD 144Hz' },
    ],
    stock: 10,
    isFeatured: true,
  },
  {
    name: 'Dell Inspiron 15 3000',
    images: ['https://via.placeholder.com/500x500?text=Dell+Inspiron'],
    category: categoryIds[0],
    brand: 'Dell',
    price: 55000,
    discount: 0,
    description: 'Reliable laptop for everyday computing needs',
    specifications: [
      { key: 'Processor', value: 'Intel Core i3-1115G4' },
      { key: 'RAM', value: '8GB DDR4' },
      { key: 'Storage', value: '256GB SSD' },
      { key: 'Display', value: '15.6" FHD' },
    ],
    stock: 25,
    isFeatured: false,
  },
  
  // Monitors
  {
    name: 'LG UltraGear 27GL650F 27" Gaming Monitor',
    images: ['https://via.placeholder.com/500x500?text=LG+UltraGear'],
    category: categoryIds[1],
    brand: 'LG',
    price: 32000,
    discount: 15,
    description: '144Hz refresh rate with 1ms response time for competitive gaming',
    specifications: [
      { key: 'Size', value: '27 inches' },
      { key: 'Resolution', value: '1920x1080 Full HD' },
      { key: 'Refresh Rate', value: '144Hz' },
      { key: 'Response Time', value: '1ms' },
      { key: 'Panel Type', value: 'IPS' },
    ],
    stock: 20,
    isFeatured: true,
  },
  {
    name: 'Samsung Odyssey G5 27"',
    images: ['https://via.placeholder.com/500x500?text=Samsung+Odyssey'],
    category: categoryIds[1],
    brand: 'Samsung',
    price: 28000,
    discount: 10,
    description: 'Curved gaming monitor with stunning visuals',
    specifications: [
      { key: 'Size', value: '27 inches' },
      { key: 'Resolution', value: '2560x1440 QHD' },
      { key: 'Refresh Rate', value: '144Hz' },
      { key: 'Curvature', value: '1000R' },
    ],
    stock: 12,
    isFeatured: true,
  },
  
  // Processors
  {
    name: 'Intel Core i5-12400F',
    images: ['https://via.placeholder.com/500x500?text=Intel+i5'],
    category: categoryIds[2],
    brand: 'Intel',
    price: 18000,
    discount: 5,
    description: '12th Gen Intel Core processor for gaming and productivity',
    specifications: [
      { key: 'Cores', value: '6 cores' },
      { key: 'Threads', value: '12 threads' },
      { key: 'Base Clock', value: '2.5 GHz' },
      { key: 'Boost Clock', value: '4.4 GHz' },
      { key: 'Socket', value: 'LGA1700' },
    ],
    stock: 30,
    isFeatured: false,
  },
  {
    name: 'AMD Ryzen 5 5600X',
    images: ['https://via.placeholder.com/500x500?text=AMD+Ryzen+5'],
    category: categoryIds[2],
    brand: 'AMD',
    price: 22000,
    discount: 8,
    description: 'Zen 3 architecture for exceptional gaming performance',
    specifications: [
      { key: 'Cores', value: '6 cores' },
      { key: 'Threads', value: '12 threads' },
      { key: 'Base Clock', value: '3.7 GHz' },
      { key: 'Boost Clock', value: '4.6 GHz' },
      { key: 'Socket', value: 'AM4' },
    ],
    stock: 25,
    isFeatured: true,
  },
  
  // Mouse
  {
    name: 'Logitech G502 HERO',
    images: ['https://via.placeholder.com/500x500?text=Logitech+G502'],
    category: categoryIds[3],
    brand: 'Logitech',
    price: 5500,
    discount: 10,
    description: 'High-performance gaming mouse with HERO 25K sensor',
    specifications: [
      { key: 'DPI', value: 'Up to 25,600' },
      { key: 'Buttons', value: '11 programmable' },
      { key: 'Weight', value: 'Adjustable' },
      { key: 'RGB', value: 'Yes' },
    ],
    stock: 40,
    isFeatured: true,
  },
  {
    name: 'Razer DeathAdder V2',
    images: ['https://via.placeholder.com/500x500?text=Razer+DeathAdder'],
    category: categoryIds[3],
    brand: 'Razer',
    price: 4800,
    discount: 0,
    description: 'Ergonomic gaming mouse with optical switches',
    specifications: [
      { key: 'DPI', value: 'Up to 20,000' },
      { key: 'Buttons', value: '8 programmable' },
      { key: 'Weight', value: '82g' },
      { key: 'RGB', value: 'Chroma RGB' },
    ],
    stock: 35,
    isFeatured: false,
  },
  
  // Keyboards
  {
    name: 'Corsair K70 RGB MK.2',
    images: ['https://via.placeholder.com/500x500?text=Corsair+K70'],
    category: categoryIds[4],
    brand: 'Corsair',
    price: 12000,
    discount: 15,
    description: 'Mechanical gaming keyboard with Cherry MX switches',
    specifications: [
      { key: 'Switch Type', value: 'Cherry MX Red' },
      { key: 'Backlight', value: 'RGB' },
      { key: 'Layout', value: 'Full-size' },
      { key: 'Wrist Rest', value: 'Detachable' },
    ],
    stock: 18,
    isFeatured: true,
  },
  {
    name: 'Redragon K552 RGB',
    images: ['https://via.placeholder.com/500x500?text=Redragon+K552'],
    category: categoryIds[4],
    brand: 'Redragon',
    price: 3500,
    discount: 5,
    description: 'Budget-friendly mechanical keyboard',
    specifications: [
      { key: 'Switch Type', value: 'Outemu Blue' },
      { key: 'Backlight', value: 'RGB' },
      { key: 'Layout', value: 'TKL' },
    ],
    stock: 50,
    isFeatured: false,
  },
  
  // PC
  {
    name: 'Custom Gaming PC - RTX 3060',
    images: ['https://via.placeholder.com/500x500?text=Gaming+PC'],
    category: categoryIds[5],
    brand: 'Custom Build',
    price: 120000,
    discount: 8,
    description: 'High-performance gaming PC with RGB lighting',
    specifications: [
      { key: 'Processor', value: 'Intel Core i5-12400F' },
      { key: 'Graphics', value: 'NVIDIA RTX 3060 12GB' },
      { key: 'RAM', value: '16GB DDR4 3200MHz' },
      { key: 'Storage', value: '512GB NVMe + 1TB HDD' },
      { key: 'Power Supply', value: '650W 80+ Bronze' },
    ],
    stock: 8,
    isFeatured: true,
  },
  
  // Speakers
  {
    name: 'Logitech Z623 2.1 Speaker System',
    images: ['https://via.placeholder.com/500x500?text=Logitech+Z623'],
    category: categoryIds[7],
    brand: 'Logitech',
    price: 15000,
    discount: 10,
    description: 'THX-certified 2.1 speaker system with powerful bass',
    specifications: [
      { key: 'Power Output', value: '200W RMS' },
      { key: 'Configuration', value: '2.1' },
      { key: 'THX Certified', value: 'Yes' },
    ],
    stock: 15,
    isFeatured: false,
  },
];

// Import data
const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('🗑️  Data Destroyed...');

    // Create users
    const users = await User.create([adminUser, regularUser]);
    console.log('✅ Users Imported...');

    // Create categories
    const createdCategories = await Category.create(categories);
    const categoryIds = createdCategories.map(cat => cat._id);
    console.log('✅ Categories Imported...');

    // Create products
    const products = generateProducts(categoryIds);
    await Product.create(products);
    console.log('✅ Products Imported...');

    console.log('\n🎉 Data Import Success!\n');
    console.log('📧 Admin Login:');
    console.log('   Email: admin@computershop.com');
    console.log('   Password: admin123\n');
    console.log('📧 User Login:');
    console.log('   Email: user@example.com');
    console.log('   Password: user123\n');

    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

// Destroy data
const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('🗑️  Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}