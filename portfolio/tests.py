from django.test import TestCase
from django.urls import reverse

from .models import ContactMessage


class PortfolioPageTests(TestCase):
    def test_homepage_renders_portfolio_sections(self):
        response = self.client.get(reverse("home"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Dondon Ape")
        self.assertContains(response, "Palawan State University")
        self.assertContains(response, "Gaming helps me unwind")
        self.assertContains(response, "Figma")

    def test_valid_contact_submission_is_saved(self):
        response = self.client.post(
            reverse("home"),
            {
                "name": "Alex Visitor",
                "email": "alex@example.com",
                "message": "I would like to talk about a project.",
                "website": "",
            },
        )

        self.assertRedirects(response, "/#contact")
        self.assertEqual(ContactMessage.objects.count(), 1)
        saved = ContactMessage.objects.get()
        self.assertEqual(saved.name, "Alex Visitor")
        self.assertEqual(saved.email, "alex@example.com")

    def test_invalid_contact_submission_is_not_saved(self):
        response = self.client.post(
            reverse("home"),
            {
                "name": "Alex Visitor",
                "email": "not-an-email",
                "message": "Hello!",
                "website": "",
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Enter a valid email address.")
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_honeypot_submission_is_rejected(self):
        response = self.client.post(
            reverse("home"),
            {
                "name": "Bot",
                "email": "bot@example.com",
                "message": "Spam",
                "website": "https://spam.example",
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(ContactMessage.objects.count(), 0)
