# Modern Image Slider - Shopify Theme Extension

A modern, feature-rich image slider theme extension for Shopify stores with multiple transition effects, touch support, and accessibility features.

## 🚀 Features

- **Multiple Transition Effects**: Slide, fade, and zoom transitions
- **Touch & Swipe Support**: Full mobile and tablet support
- **Keyboard Navigation**: Arrow keys for accessibility
- **Customizable Controls**: Multiple arrow and dot styles
- **Autoplay with Progress Bar**: Visual progress indicator
- **Responsive Design**: Optimized for all screen sizes
- **Performance Optimized**: Lazy loading and intersection observer
- **Accessibility Compliant**: WCAG 2.1 AA standards
- **Easy Customization**: Extensive settings in theme editor

## 📱 Screenshots

![Modern Image Slider](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Modern+Image+Slider)

## 🛠 Installation

### Method 1: Shopify App Store (Recommended)
1. Visit the [Shopify App Store](https://apps.shopify.com)
2. Search for "Modern Image Slider"
3. Click "Add app" and follow the installation process

### Method 2: Manual Installation
1. Download the extension files
2. Upload to your theme's `extensions/` folder
3. Enable the extension in your theme settings

## 🎯 Usage

### Adding the Slider to Your Theme

1. **In Theme Editor:**
   - Go to your theme's customizer
   - Navigate to the section where you want to add the slider
   - Click "Add section" and select "Modern Image Slider"

2. **In Theme Code:**
   ```liquid
   {% section 'slider-banner' %}
   ```

### Configuration Options

#### General Settings
- **Autoplay Speed**: Set autoplay duration (0-10 seconds, 0 disables autoplay)
- **Transition Effect**: Choose from slide, fade, or zoom
- **Show Navigation Arrows**: Toggle arrow navigation
- **Show Navigation Dots**: Toggle dot navigation

#### Arrow Styles
- **Modern**: Rounded buttons with backdrop blur
- **Minimal**: Clean, transparent design
- **Bold**: White background with shadow
- **Outline**: Transparent with white border

#### Dot Styles
- **Circle**: Traditional circular dots
- **Line**: Horizontal line indicators
- **Pill**: Rounded rectangle indicators
- **Square**: Square indicators

#### Slide Configuration
- Upload up to 5 images per slider
- Add clickable links for each slide
- Automatic image optimization and responsive sizing

## 🎨 Customization

### CSS Customization
The slider uses CSS custom properties for easy theming:

```css
.modern-slider {
  --slider-border-radius: 15px;
  --slider-background: #f5f5f5;
  --arrow-color: #ffffff;
  --dot-color: rgba(0, 0, 0, 0.25);
  --progress-color: rgba(255, 255, 255, 0.9);
}
```

### JavaScript Events
The slider fires custom events for advanced integration:

```javascript
// Listen for slide changes
slider.addEventListener('slideChange', (event) => {
  console.log('Slide changed to:', event.detail.currentIndex);
});

// Listen for autoplay start/stop
slider.addEventListener('autoplayStart', () => {
  console.log('Autoplay started');
});
```

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- iOS Safari 12+
- Android Chrome 60+

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support with arrow keys
- **Screen Reader Support**: Proper ARIA labels and roles
- **Focus Management**: Visible focus indicators
- **Reduced Motion**: Respects user's motion preferences
- **High Contrast**: Compatible with high contrast modes

## 🚀 Performance

- **Lazy Loading**: Images load only when needed
- **Intersection Observer**: Pauses autoplay when not visible
- **Optimized Animations**: Hardware-accelerated transitions
- **Minimal Bundle Size**: Lightweight JavaScript and CSS
- **Core Web Vitals**: Optimized for Google's performance metrics

## 🔧 Development

### Prerequisites
- Node.js 20.10+
- Shopify CLI 3.0+
- Git

### Setup
```bash
# Clone the repository
git clone https://github.com/your-username/modern-image-slider.git
cd modern-image-slider

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building
```bash
# Build for production
npm run build

# Deploy to Shopify
npm run deploy
```

## 📝 Changelog

### Version 1.0.0
- Initial release
- Multiple transition effects
- Touch and keyboard support
- Responsive design
- Accessibility features
- Performance optimizations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [GitHub Wiki](https://github.com/your-username/modern-image-slider/wiki)
- **Issues**: [GitHub Issues](https://github.com/your-username/modern-image-slider/issues)
- **Email**: support@your-domain.com
- **Discord**: [Join our community](https://discord.gg/your-discord)

## 🙏 Acknowledgments

- Shopify for the amazing platform
- The open-source community for inspiration
- Beta testers for valuable feedback

---

Made with ❤️ for the Shopify community