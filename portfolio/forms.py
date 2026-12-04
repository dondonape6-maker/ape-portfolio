from django import forms

from .models import ContactMessage


class ContactForm(forms.ModelForm):
    website = forms.CharField(required=False, widget=forms.HiddenInput)

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "message"]
        widgets = {
            "name": forms.TextInput(
                attrs={"autocomplete": "name", "placeholder": "Your name"}
            ),
            "email": forms.EmailInput(
                attrs={"autocomplete": "email", "placeholder": "you@example.com"}
            ),
            "message": forms.Textarea(
                attrs={"rows": 4, "placeholder": "A little about what you have in mind…"}
            ),
        }

    def clean_website(self):
        website = self.cleaned_data["website"]
        if website:
            raise forms.ValidationError("Unable to accept this submission.")
        return website
