# LLM Playground

A full-stack web application that allows users to interact with Large Language Models (LLMs) in real-time.

## Features

- Interact with multiple Mistral AI models
- Adjustable generation parameters (temperature, max tokens, top-p)
- Real-time response display
- Clean and simple user interface

## Prerequisites

- Python 3.8+
- Node.js 14+
- Mistral AI API key (get it from [console.mistral.ai](https://console.mistral.ai/))

## Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv .venv
   ```

3. Activate the virtual environment:
   ```bash
   # On Windows
   .venv\Scripts\activate
   # On macOS/Linux
   source .venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
   Then edit the `.env` file and add your Mistral API key.

6. Start the backend server:
   ```bash
   python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file from the example:
   ```bash
   cp .env.example .env.local
   ```
   Edit the `.env.local` file if you need to change the backend API URL.

4. Start the frontend development server:
   ```bash
   npm run dev
   ```

## Usage

1. Make sure both backend and frontend servers are running
2. Open your browser and go to `http://localhost:3000`
3. Select a model from the dropdown
4. Enter your prompt in the text area
5. Click "Generate Response" to see the AI output

## Available Models

The application will display all models available with your Mistral API key. Some popular models include:
- `mistral-small-latest`
- `mistral-medium-latest`
- `mistral-large-latest`
- `mistral-tiny`

## API Endpoints

- `GET /api/health` - Check backend health
- `GET /api/models` - List available models
- `POST /api/generate` - Generate text from prompt

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.