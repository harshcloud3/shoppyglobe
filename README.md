# ShoppyGlobe 🛒

This is an e-commerce web application that I built as part of my React assignment. The idea was to create a simple online shopping platform where users can browse products, add them to a cart, and go through a basic checkout process.

I tried to keep it practical and focused on core features rather than overcomplicating things.

---

## 🔗 Project Link

GitHub Repository:  
https://github.com/harshcloud3/shoppyglobe

---

## ⚙️ Tech Stack

- React 18 – main frontend library  
- Vite – for fast project setup and development  
- Redux Toolkit – to manage cart and product state  
- React Router – for navigation between pages  
- CSS – custom styling (no frameworks used)  
- DummyJSON API – for fetching product data  

---

## 🚀 How to Run Locally

1. Clone the repository:
git clone https://github.com/harshcloud3/shoppyglobe.git

2. Move into the project folder:
cd shoppyglobe

3. Install dependencies:
npm install

4. Start the project:
npm run dev

5. Open in browser:
http://localhost:5173

---

## 🧩 Features

### 🛍️ Product Features

- Products are fetched from an API on page load  
- Displayed in a grid layout  
- Each product shows image, title, price, brand, and rating  
- Click on a product to view details  
- Search functionality  
- Filters:
  - Category  
  - Price range  
  - Minimum rating  
- Sorting by price and rating  

---

### 🛒 Cart Features

- Add items to cart  
- Remove items from cart  
- Update quantity (minimum 1)  
- Auto-updating total price  
- Cart persists using localStorage  

---

### 💳 Checkout Features

- Basic checkout form  
- Input validation  
- Order summary  
- Place order clears cart and redirects  

---

### 📱 Other Features

- 404 page for invalid routes  
- Responsive design (mobile + tablet)  
- Lazy loading for performance  

---

## ⚠️ Challenges I Faced

- Redux was confusing initially  
- Cart reset on refresh → fixed with localStorage  
- Quantity going below 1 → added validation  
- Responsive layout adjustments  
- Handling API errors  

---

## 📚 What I Learned

- Real-world Redux usage  
- API handling with useEffect  
- Importance of performance optimization  
- React project structure  
- Debugging using console.log  

---

## 📁 Project Structure

shoppyglobe/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── store/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── README.md

---

## 🌐 API Used

DummyJSON API  
https://dummyjson.com/products  

---

## 🔮 Future Improvements

- Add authentication  
- Integrate payment gateway  
- Write tests  
- Add loading skeletons  
- Wishlist feature  

---

## 💬 Final Thoughts

This project was a great learning experience. It helped me understand how different parts of a React application work together in a real scenario.

---

## 📞 Contact

GitHub: harshcloud3  
Project Link: https://github.com/harshcloud3/shoppyglobe
