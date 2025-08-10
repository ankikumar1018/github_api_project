FROM python:3.11-slim

# Prevents Python from writing pyc files & enables stdout logging
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Install netcat for DB wait script
RUN apt-get update && apt-get install -y netcat-openbsd && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy project files
COPY . .

# Ensure the entrypoint script is executable
RUN chmod +x /app/entrypoint.sh

# Fix permissions for all files so the container user can run them
RUN chown -R root:root /app && chmod -R 755 /app

# Use non-root user if needed (optional)
# USER 1000:1000

ENTRYPOINT ["/app/entrypoint.sh"]
