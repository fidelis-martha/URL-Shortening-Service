# LinkFlow – URL Shortening Service

LinkFlow is a full-stack application that converts long URLs into short, shareable links. Built for the Tech With Naza BuildCamp, it allows users to generate, copy, and open shortened links.

## Live Preview and Demo

- [Try LinkFlow](https://linkflow-jz0r.onrender.com/)
- [Watch the demo video](https://screenapp.io/app/share/v3fk2xZ8-0N__GkSR3_CQdQ5)

## Features

- Generate and copy short URLs.
- Redirect short links to their original websites.
- Track link access counts.
- Update and delete links through the backend API.

## Technologies Used

React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Neon, Render, and GitHub.

## Challenges and Solutions

- Frontend and backend integration: I separated API requests into a service file to keep the React components organized.
- Unique short links: I used Node.js crypto and a PostgreSQL unique constraint to prevent duplicate short codes.
- Deployment and security: I configured environment variables for Render and Neon and removed `.env` and `node_modules` from Git tracking.
- User interface: I used Tailwind CSS to improve the form layout and make the generated URL and copy button easier to use.

## Run Locally

Clone the repository, install dependencies in the `backend` and `frontend` folders, and configure the backend environment variables.

Run `npm run dev` in the backend and frontend folders to start the application.

---

## API Documentation

Developers can use the LinkFlow REST API to build their own URL-shortening applications.

**Base URL:** `https://url-shortening-service-gk2b.onrender.com`

### Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/shorten` | Create a short URL |
| GET | `/r/:code` | Redirect to the original URL |
| GET | `/shorten/:code` | Retrieve link details |
| GET | `/shorten/:code/stats` | Get link statistics |
| PUT | `/shorten/:code` | Update a link |
| DELETE | `/shorten/:code` | Delete a link |

### Example Request

```javascript
const response = await fetch(
  "https://url-shortening-service-gk2b.onrender.com/shorten",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: "https://example.com" })
  }
);

const data = await response.json();
console.log(data);
```

Developed as part of the Tech With Naza BuildCamp.

## Author

Martha
