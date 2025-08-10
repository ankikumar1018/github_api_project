#!/bin/bash
set -e

# Wait for DB
if [ "$DATABASE" = "postgres" ]
then
    echo "Waiting for PostgreSQL..."
    until nc -z $POSTGRES_HOST $POSTGRES_PORT; do
      sleep 0.1
    done
    echo "PostgreSQL started"
fi

# Local development mode
if [ "$DJANGO_ENV" = "local" ]
then
    python manage.py runserver 0.0.0.0:8000
else
    # Production mode with Gunicorn
    python manage.py migrate
    python manage.py collectstatic --noinput
    gunicorn github_api_project.wsgi:application --bind 0.0.0.0:8000
fi
