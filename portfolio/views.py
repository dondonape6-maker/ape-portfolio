from django.conf import settings
from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import ContactForm


def home(request):
    form_available = settings.CONTACT_FORM_AVAILABLE
    form = ContactForm(request.POST or None) if form_available else ContactForm()

    if request.method == "POST":
        if not form_available:
            messages.error(
                request,
                "The message form is temporarily unavailable. "
                "Please email Dondon directly instead.",
            )
        elif form.is_valid():
            form.save()
            messages.success(
                request,
                "Thanks for reaching out. Your message has been received.",
            )
            return redirect("home#contact")

    return render(
        request,
        "portfolio/index.html",
        {
            "contact_form": form,
            "form_available": form_available,
        },
    )
