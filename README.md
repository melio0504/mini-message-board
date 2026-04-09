# Mini Message Board

A small message board app built with Express and EJS.

Users can:
- View all messages on the board
- Add a new message through a form
- Open a single message details page

## Screenshots

### Home Page

![Home page screenshot](assets/home.png)

### New Message Form

![New message form screenshot](assets/form.png)

## Tech Stack

- Node.js
- Express
- EJS

## Features

- In-memory message storage (no database)
- Server-side rendering with EJS templates
- Message detail route using a dynamic URL parameter (`/messages/:id`)
- Basic 404 handling for invalid message IDs

## Routes

- `GET /` - Render the message board list
- `GET /new` - Render the new message form
- `POST /new` - Create a new message and redirect to `/`
- `GET /messages/:id` - Render one message by index

## Notes

- Messages reset whenever the server restarts because they are stored in memory.
- This project is a great base for adding persistence (for example, a database) and validation.
