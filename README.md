# Dondon Ape — Personal Portfolio

A responsive one-page portfolio built with Django 5.0.4, SQLite, HTML, CSS, and vanilla JavaScript. It includes an accessible hobby switcher, project-detail dialogs, a Django contact form, and an admin inbox for saved messages.

## Run locally

Python 3.10 or later is required for Django 5.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
export DEBUG=True
export DJANGO_SECRET_KEY="replace-this-with-a-local-development-key"
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Contact messages are stored in the local SQLite database and can be reviewed at `/admin/`.

Run the Django tests with:

```bash
python manage.py test
```

## Deploy to Vercel

Vercel supports Django's WSGI entry point and collects the configured static files. Create/link the Vercel project as `ape-portfolio`, set `DJANGO_SECRET_KEY` and a durable PostgreSQL `DATABASE_URL` in the Vercel project’s environment variables, run migrations against that database, then set `CONTACT_FORM_ENABLED=true` and deploy:

```bash
vercel link --project ape-portfolio
vercel deploy --prod
```
