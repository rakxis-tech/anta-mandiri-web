const fs = require('fs');
const path = require('path');

const PRODUCTS_JSON_PATH = path.join(__dirname, 'src', 'data', 'products.json');
const IMAGES_DIR = path.join(__dirname, 'public', 'images', 'products');

// Allowed image extensions
const VALID_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

function syncImages() {
  try {
    console.log('🔄 Memulai sinkronisasi katalog produk...');
    
    // Read current products.json
    const rawData = fs.readFileSync(PRODUCTS_JSON_PATH, 'utf-8');
    const productsData = JSON.parse(rawData);
    
    // Create base images dir if not exists
    if (!fs.existsSync(IMAGES_DIR)) {
      fs.mkdirSync(IMAGES_DIR, { recursive: true });
    }
    
    let updatedCount = 0;

    // Loop through categories
    productsData.categories = productsData.categories.map(category => {
      const categoryDir = path.join(IMAGES_DIR, category.id);
      
      // Create category folder if it doesn't exist
      if (!fs.existsSync(categoryDir)) {
        fs.mkdirSync(categoryDir, { recursive: true });
        console.log(`📁 Dibuat folder baru: public/images/products/${category.id}`);
      }
      
      // Read files in category folder
      const files = fs.readdirSync(categoryDir);
      
      // Filter valid images and map to relative URL paths
      const images = files
        .filter(file => VALID_EXTENSIONS.includes(path.extname(file).toLowerCase()))
        .sort((a, b) => a.localeCompare(b, undefined, {numeric: true, sensitivity: 'base'})) // Sort alphabetically/numerically naturally
        .map(file => `/images/products/${category.id}/${file}`);
      
      // Set the first image as cover image, or keep original if empty (or set null)
      let coverImage = category.image;
      if (images.length > 0) {
        coverImage = images[0];
      }
      
      // Check if there are changes
      if (JSON.stringify(category.images) !== JSON.stringify(images)) {
        updatedCount++;
      }

      return {
        ...category,
        image: coverImage, // Update cover image to first image found
        images: images     // Store all images array
      };
    });
    
    // Write back to products.json
    fs.writeFileSync(PRODUCTS_JSON_PATH, JSON.stringify(productsData, null, 2));
    
    console.log(`✅ Sinkronisasi selesai! ${updatedCount} kategori diperbarui.`);
    console.log(`💡 Masukkan foto ke folder: public/images/products/<id_kategori>/ lalu jalankan 'npm run sync'`);
    
  } catch (error) {
    console.error('❌ Terjadi kesalahan saat sinkronisasi:', error);
  }
}

syncImages();
