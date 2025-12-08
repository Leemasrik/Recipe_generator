# Recipe Generator Web Application (MERN Stack)

The Recipe Generator is a full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to generate cooking recipes dynamically by fetching real-time data from an external recipe API. Users can search recipes based on ingredients or dish names and receive detailed cooking instructions.

This project demonstrates real-world full-stack development, API integration, frontend–backend communication, and dynamic content rendering.

---

## Live Demo

Add your deployed link here (if available):  
https://your-live-link-here.com  

---

## Why This Project Matters

- Solves a real-life problem of deciding what to cook with available ingredients  
- Demonstrates full-stack MERN development  
- Shows real-time API data fetching and integration  
- Highlights frontend–backend communication using REST APIs  
- Scalable architecture suitable for production deployment  
- Strong portfolio project for full-stack and backend roles  

---

## Key Features

- Recipe search using ingredients or dish name  
- Real-time data fetched from an external Recipe API  
- Dynamic recipe display with instructions and ingredients  
- Fast and responsive React-based UI  
- Backend API built with Node.js and Express  
- MongoDB database support for storing user data or saved recipes (if used)  
- Clean and modular project structure  
- Error handling for invalid input and API failures  

---

## Tech Stack

Frontend:
- React.js  
- HTML, CSS, JavaScript  
- Axios / Fetch API  

Backend:
- Node.js  
- Express.js  

Database:
- MongoDB (if used for storing users or favorites)  

External Integration:
- Recipe API for fetching real-time recipe data  

Tools:
- Git and GitHub  
- VS Code  
- Postman for API testing  
- npm for package management  

---

## Project Structure

1. client/ – React frontend  
2. server/ – Node.js and Express backend  
3. package.json – Project dependencies  
4. .env – Environment variables (API keys, DB URL)  
5. README.md – Project documentation  

---

## Installation and Setup

1. Clone the repository  
   git clone https://github.com/Leemasrik/Recipe_generator.git  
   cd Recipe_generator  

2. Install frontend dependencies  
   cd client  
   npm install  

3. Install backend dependencies  
   cd ../server  
   npm install  

4. Configure environment variables  
   Create a `.env` file inside the `server` folder and add:  
   MONGO_URI=your_mongodb_connection_string  
   API_KEY=your_recipe_api_key  
   PORT=5000  

5. Start the backend server  
   npm start  

6. Start the frontend  
   cd ../client  
   npm start  

7. Open your browser and go to  
   http://localhost:3000  

---

## System Architecture

- React handles all user interactions and UI rendering  
- React sends HTTP requests to the Node.js backend  
- Express processes requests and calls the external Recipe API  
- API response is processed and sent back to the frontend  
- MongoDB is used to store user data or saved recipe data (if enabled)  

Data Flow:  
User → React Frontend → Node + Express Backend → External Recipe API  
External API → Backend → Frontend → User

---

## Internal Working (Technical Flow)

1. User enters ingredients or a dish name in the React UI  
2. Frontend sends a request to the backend using Axios  
3. Backend validates input and forwards the request to the external Recipe API  
4. API returns recipe data including ingredients and cooking steps  
5. Backend processes and formats the response  
6. Frontend displays the recipe results dynamically to the user  

---

## API Integration

- External recipe data is fetched using REST API calls  
- Secure API keys stored using environment variables  
- Error handling implemented for:
  - Invalid API responses  
  - Network failures  
  - Empty search results  

---

## Performance and Scalability

- Asynchronous API requests  
- Optimized API response handling  
- Modular backend structure for easy scaling  
- Frontend component-based design using React  
- Environment-based configuration for production deployment  

---

## Future Enhancements

- User authentication and login system  
- Save favorite recipes  
- Personalized recommendations  
- Nutrition calculation and calorie tracking  
- Advanced filters (diet type, cuisine, allergies)  
- Mobile-friendly UI optimizations  
- Full cloud deployment using Vercel, Render, or AWS  

---

## What I Learned from This Project

- Full-stack MERN application development  
- Frontend and backend integration using REST APIs  
- Working with third-party APIs  
- Environment variable security  
- Real-time data rendering in React  
- Backend API design using Express  
- Scalable project structuring  

---

## Final Conclusion

The Recipe Generator is a complete full-stack MERN application that demonstrates my ability to build real-world web applications using modern technologies. It showcases strong frontend development using React, efficient backend API handling using Node.js and Express, and seamless integration of external APIs for dynamic data generation.

This project reflects my readiness for full-stack development roles and my ability to design, implement, and deploy production-ready applications.

---

## Author

Leemasri Karna  
GitHub: https://github.com/Leemasrik  

