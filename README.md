# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Running Locally

To run this project on your local machine, follow these steps:

1.  **Prerequisites**: Make sure you have [Node.js](https://nodejs.org/) (which includes npm) installed.

2.  **Install Dependencies**: Open a terminal in the project root folder and run:
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**: This project uses the Google AI Gemini model via Genkit. You'll need an API key.
    *   Create a file named `.env` in the project root.
    *   Add your Gemini API key to it. You can get a key from [Google AI Studio](https://aistudio.google.com/app/apikey).
      ```
      GEMINI_API_KEY="YOUR_API_KEY_HERE"
      ```

4.  **Run the Development Server**: Start the Next.js development server by running:
    ```bash
    npm run dev
    ```

5.  **Open the App**: Open [http://localhost:9002](http://localhost:9002) in your web browser to see the application.
