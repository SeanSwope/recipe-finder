class ImageLoader {
  private static recipeImageMap = import.meta.glob('../assets/images/*.{webp,png,jpg,jpeg,svg}', {
    eager: true,
    import: 'default',
  }) as Record<string, string>;

  static resolve(imagePath: string): string {
    const imageFileName = imagePath.split('/').pop();
    const imageKey = imageFileName ? `../assets/images/${imageFileName}` : '';

    return imageKey && this.recipeImageMap[imageKey] ? this.recipeImageMap[imageKey] : imagePath;
  }
}

export default ImageLoader;
