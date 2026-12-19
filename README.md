# StoreEase – Inventory Management System

## Project Overview
StoreEase is an Inventory Management System developed to manage products, categories, suppliers, purchases, and sales. It helps maintain stock levels and track inventory efficiently.

## Features
- Dashboard with total products, suppliers, categories, and stock details.
- Product Management – Add, Update, Delete, and View Products.
- Category Management – Manage product categories.
- Supplier Management – Manage supplier details.
- Purchase Management – Record purchases and automatically increase stock.
- Sales Management – Record sales and automatically decrease stock.
- Search and filter products.
- Form validation and error handling.
- Real-time communication using SignalR.

## Technologies Used
**Backend:** ASP.NET Core Web API, C#, Entity Framework Core  
**Frontend:** Angular 18, TypeScript, HTML, CSS, Bootstrap  
**Database:** SQL Server  
**Tools:** Visual Studio 2022, VS Code, Git, GitHub, Swagger

## Project Structure
- `StoreEase.API` – Backend Web API
- `StoreEase.UI` – Angular frontend
- `StoreEase.sln` – Visual Studio solution

## How to Run

### Backend
1. Open `StoreEase.sln` in Visual Studio.
2. Update the SQL Server connection string in `appsettings.json` if required.
3. Apply database migrations.
4. Run the ASP.NET Core API.

### Frontend
1. Open the `StoreEase.UI` folder in VS Code.
2. Run `npm install`.
3. Run `ng serve`.
4. Open `http://localhost:4200` in your browser.

## Author
Developed as a Full Stack .NET and Angular project.
