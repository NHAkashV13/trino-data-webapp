# Trino Frontend Table (TypeScript)

## Project Structure

- `index.html` — Main HTML file
- `style.css` — Table and layout styles
- `app.ts` — TypeScript logic for fetching, parsing, and rendering CSV
- `tsconfig.json` — TypeScript compiler config

## Setup Instructions

### 1. Compile TypeScript

Make sure you have TypeScript installed:

```bash
npm install -g typescript
```

Compile the TypeScript file:

```bash
cd frontend
tsc
```

This will generate `app.js` in the same directory.

### 2. Serve the Frontend

You can use any static file server. For example, with Python:

```bash
cd frontend
python3 -m http.server 8081
```

Then open [http://localhost:8081](http://localhost:8081) in your browser.

### 3. Backend: Generate CSV

Run your FastAPI backend to generate `trino_output.csv`:

- Start the backend server (see your FastAPI docs)
- Call the `/query-and-save` endpoint to generate the CSV

### 4. Serve the CSV File

Ensure `trino_output.csv` is accessible to the frontend.  
You can copy it to the `frontend` directory, or configure FastAPI to serve it as a static file.

### 5. View Results

Once `app.js` is compiled and `trino_output.csv` is present in the same directory as `index.html`, open the frontend in your browser.  
The table will display the Trino query results.

## Troubleshooting

- If you see "Failed to fetch CSV", check that `trino_output.csv` is present and accessible.
- If the table is empty, ensure the backend query succeeded and the CSV is not empty.
