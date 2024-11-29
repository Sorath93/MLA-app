# Dockerfile for Goals microservice
FROM python:3.9.7-slim

# Set the working directory
WORKDIR /app

# Copy requirements and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code
COPY . .

# Expose the service port
EXPOSE 8000

# Run the Flask app
CMD ["python", "app.py"]

