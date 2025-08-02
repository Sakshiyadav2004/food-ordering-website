# FoodHub - Food Ordering Website
The website is live https://food-hub-ashen.vercel.app/

A modern, responsive food ordering website built with HTML, CSS, and JavaScript. This project demonstrates a complete food delivery platform with user authentication, menu management, cart functionality, payment processing, and order tracking.

## 🚀 Features

### Core Functionality
- **User Authentication**: Login and registration system with local storage
- **Menu Management**: Dynamic menu display with categories and search
- **Shopping Cart**: Add/remove items with quantity management
- **Payment Processing**: Simulated payment gateway integration
- **Order Tracking**: Real-time order status updates
- **Responsive Design**: Mobile-first approach with modern UI

### Advanced Features
- **Voice Search**: Speech recognition for hands-free menu search
- **Search & Filter**: Text search and category filtering
- **Local Storage**: Persistent cart and user data
- **Smooth Animations**: Modern CSS animations and transitions
- **Mobile Menu**: Hamburger menu for mobile devices
- **Form Validation**: Client-side form validation
- **Error Handling**: Comprehensive error management

### UI/UX Features
- **Modern Design**: Clean, professional interface
- **Hero Section**: Engaging landing page with call-to-action
- **Menu Grid**: Beautiful food item cards with images
- **Modal System**: Login, registration, checkout, and tracking modals
- **Cart Sidebar**: Slide-out shopping cart
- **Loading States**: Visual feedback for user actions
- **Success/Error Messages**: Toast notifications

## 📁 Project Structure

```
project/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Dynamic functionality and interactivity
- **Font Awesome**: Icons and visual elements
- **Google Fonts**: Typography (Poppins)
- **Unsplash**: High-quality food images

## 🎯 Key Features Explained

### 1. User Authentication
- Login and registration modals
- Local storage for user persistence
- Form validation and error handling
- User session management

### 2. Menu System
- Dynamic menu loading from JavaScript data
- Category filtering (Pizza, Burgers, Pasta, Salads, Desserts)
- Real-time search functionality
- Voice search capability
- Beautiful food cards with ratings and preparation times

### 3. Shopping Cart
- Add items to cart with quantity management
- Persistent cart data using localStorage
- Slide-out cart sidebar
- Real-time total calculation
- Remove items and update quantities

### 4. Checkout Process
- Order summary display
- Delivery information form
- Payment information form
- Simulated payment processing
- Order confirmation

### 5. Order Tracking
- Real-time order status updates
- Visual progress indicators
- Estimated delivery time
- Step-by-step tracking

### 6. Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly interface
- Optimized for all screen sizes

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start exploring the features!

### For Development
If you want to run this locally with a web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 📱 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ⚠️ Voice search: Chrome/Edge only

## 🎨 Customization

### Adding New Menu Items
Edit the `menuData` array in `script.js`:

```javascript
{
    id: 11,
    name: "New Dish",
    description: "Description of the dish",
    price: 15.99,
    category: "pizza", // or "burger", "pasta", "salad", "dessert"
    image: "https://your-image-url.com/image.jpg",
    rating: 4.5,
    preparationTime: "20-25 min"
}
```

### Changing Colors
Update the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #ff6b35;
    --secondary-color: #e55a2b;
    --accent-color: #ff4757;
}
```

### Adding New Categories
1. Add the category to the filter tags in `index.html`
2. Add menu items with the new category in `script.js`
3. Update the filter functionality if needed

## 🔧 Advanced Features

### Voice Search
The website includes voice search functionality using the Web Speech API:
- Click the microphone icon in the search bar
- Speak your search terms
- Results are automatically filtered

### Local Storage
The website uses localStorage for:
- Shopping cart persistence
- User login state
- Form data (optional)

### Performance Optimizations
- Debounced search functionality
- Lazy loading of images
- Optimized CSS animations
- Efficient DOM manipulation

## 🐛 Troubleshooting

### Common Issues

1. **Voice search not working**
   - Ensure you're using Chrome or Edge
   - Check microphone permissions
   - Try refreshing the page

2. **Cart not saving**
   - Check if localStorage is enabled
   - Clear browser cache and try again

3. **Images not loading**
   - Check internet connection
   - Verify image URLs are accessible

4. **Mobile menu not working**
   - Ensure JavaScript is enabled
   - Check for console errors

## 📈 Future Enhancements

### Planned Features
- [ ] Backend integration with Node.js/Express
- [ ] Real payment gateway (Stripe/PayPal)
- [ ] User profile management
- [ ] Order history
- [ ] Restaurant ratings and reviews
- [ ] Push notifications
- [ ] Offline functionality (PWA)
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Advanced filtering (price, rating, etc.)

### Technical Improvements
- [ ] API integration for real menu data
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real-time order updates (WebSocket)
- [ ] Image optimization and CDN
- [ ] SEO optimization
- [ ] Performance monitoring
- [ ] Unit testing
- [ ] CI/CD pipeline

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for food lovers everywhere.

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Unsplash for beautiful food images
- The open-source community for inspiration

---


**Note**: This is a frontend demonstration project. In a production environment, you would need to integrate with a backend API, implement proper security measures, and use real payment gateways. 
