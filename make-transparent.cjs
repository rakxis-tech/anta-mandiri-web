const Jimp = require('jimp');

async function makeTransparent() {
  const images = [
    { in: 'public/images/logo-premium-1.jpg', out: 'public/images/logo-premium-transparent.png' },
    { in: 'public/images/logo-premium-2.jpg', out: 'public/images/logo-mark-transparent.png' }
  ];
  
  for (const img of images) {
    try {
      const image = await Jimp.read(img.in);
      
      // Make black pixels transparent
      image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
        const red = this.bitmap.data[idx + 0];
        const green = this.bitmap.data[idx + 1];
        const blue = this.bitmap.data[idx + 2];
        
        // If the pixel is dark (close to black)
        if (red < 50 && green < 50 && blue < 50) {
          // Calculate an alpha value based on how dark it is
          const brightness = (red + green + blue) / 3;
          const alpha = Math.floor((brightness / 50) * 255);
          this.bitmap.data[idx + 3] = alpha; // Set alpha
        }
      });
      
      await image.writeAsync(img.out);
      console.log(`Successfully created ${img.out}`);
    } catch (error) {
      console.error(`Error processing ${img.in}:`, error);
    }
  }
}

makeTransparent();
