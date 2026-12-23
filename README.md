
# Ouidah Reads

Ouidah Reads is a simple library management application that allows users to browse a collection of books, check their availability, and borrow available books.

The application uses Django REST-style JSON endpoints for the backend and React for the frontend.

# Demo Video
`https://drive.google.com/file/d/1BJyjuqvrya0hoImrGcSgFiNJD5sWbMDu/view?usp=share_link`

## Features

- View the available book collection.
- See each book's title, author, and availability status.
- Borrow an available book using a member ID.
- Automatically update a book's availability after a successful borrow.
- Store book, member, and loan records in the database.
- Manage library records through the Django admin interface.

## Technologies Used

**Backend**
- Python
- Django
- SQLite
- Django CORS Headers

**Frontend**
- React
- JavaScript
- Vite
- CSS

## Project Structure

```text
ouidah-reads/
├── backend/
│   ├── config/
│   ├── library/
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python
- Node.js and npm

### 1. Clone the repository

```bash
git clone https://github.com/A-n-u-O/ouidah-reads.git
cd ouidah-reads
```

### 2. Set up the backend

Navigate into the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Run database migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend runs at `http://127.0.0.1:8000/`.

### 3. Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed in your terminal, usually `http://localhost:5173/`.

## Database Setup

After creating your administrator account, visit:

`http://127.0.0.1:8000/admin/`

Log in and add books and members through the Django admin interface.

A member ID is required when borrowing a book.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books/` | Retrieve all books and their availability |
| POST | `/api/borrow/` | Borrow an available book |

### Get Books

**Request:**

```http
GET /api/books/
```

**Response:**

```json
{
  "books": [
    {
      "id": 1,
      "title": "Things Fall Apart",
      "author": "Chinua Achebe",
      "available": true
    }
  ]
}
```

### Borrow a Book

**Request:**

```http
POST /api/borrow/
Content-Type: application/json
```

**Request body:**

```json
{
  "member_id": 1,
  "book_id": 1
}
```

**Successful response:**

```json
{
  "message": "Book borrowed successfully.",
  "loan_id": 1,
  "book": "Things Fall Apart",
  "member": "Member Name"
}
```

### Response Status Codes

| Status | Meaning |
|---|---|
| 201 | Book borrowed successfully |
| 400 | Invalid request or book unavailable |
| 404 | Member or book not found |
| 405 | Unsupported HTTP method |

## AI-Assisted Development

AI tools were used during development to support:
- Understanding Django models, database relationships, and migrations.
- Planning and implementing API endpoints.
- Troubleshooting errors during development.
- Structuring the React frontend and connecting it to the backend.
- Reviewing implementation decisions and improving project documentation.

AI-generated suggestions were reviewed, tested, and adapted during implementation.

## Demo Video


## Future Improvements

- Member registration and authentication.
- A dedicated member interface.
- Book return functionality.
- Borrowing history and loan management.
- Improved input validation and user feedback.

## Author

Developed as part of the She Code Africa FutureHer AI Intermediate Programme.
