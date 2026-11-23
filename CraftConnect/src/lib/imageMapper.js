/**
 * Maps a product to a local image of the artisan (human) who made it
 * or a human craftsperson performing the relevant craft.
 */
export const getHumanImage = (product) => {
  if (!product) return '/Kashmiri-Artist.jpg';
  
  const title = (product.title || '').toLowerCase();
  const category = (product.category || '').toLowerCase();

  // Weaving / Pashmina / Shawl
  if (
    title.includes('shawl') || 
    title.includes('pashmina') || 
    title.includes('weaving') || 
    title.includes('kani') ||
    category.includes('clothing') ||
    category.includes('weaver')
  ) {
    return '/Rafugar-Artisan-Craft-1024x576.jpg';
  }

  // Clay / Pottery
  if (
    title.includes('clay') || 
    title.includes('pot') || 
    title.includes('utensils') || 
    title.includes('pottery') ||
    (category.includes('kitchenware') && title.includes('utensils'))
  ) {
    return '/clay-molding.jpg';
  }

  // Wood Carving / Woodworks / Furniture
  if (
    title.includes('wood') || 
    title.includes('table') || 
    title.includes('bookshelf') || 
    title.includes('carved') || 
    category.includes('furniture')
  ) {
    if (title.includes('bookshelf')) {
      return '/Kashmir-craftsmen.jpeg';
    }
    return '/hero-wood-carving.jpg';
  }

  // Papier-Mache
  if (
    title.includes('papier') || 
    title.includes('mâché') || 
    title.includes('mache')
  ) {
    if (title.includes('jewellery') || title.includes('box')) {
      return '/women-painting.png';
    }
    return '/Kashmiri-Artist.jpg';
  }

  // Hookah / Brass / Copper Engraving
  if (
    title.includes('hookah') || 
    title.includes('brass') || 
    title.includes('copper') || 
    title.includes('samovar') ||
    title.includes('metal')
  ) {
    if (title.includes('hookah')) {
      return '/artisan-pipe.jpg';
    }
    return '/Kashmir-craftsmen.jpeg';
  }

  // Fallback to general artisans/artists
  return '/Kashmiri-Artist.jpg';
};

/**
 * Mutates or maps product records to have their imageUrl set to their human artisan image
 */
export const mapProductsWithHumanImages = (products) => {
  if (!products) return [];
  return products.map(product => ({
    ...product,
    imageUrl: getHumanImage(product)
  }));
};
