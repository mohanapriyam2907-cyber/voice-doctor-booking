# Quick test checklist

Run `docker compose up --build`, then open `http://localhost:8080`.

- [ ] The main screen loads without API keys.
- [ ] Language selector changes the spoken prompt language.
- [ ] Microphone permission can be requested.
- [ ] A complete sample flow can be completed: doctor, location, date, time, confirmation.
- [ ] The summary is displayed and marked as a demonstration only.
- [ ] Typing answers works when speech recognition is unavailable.
- [ ] Repeat and Start over controls work.
- [ ] The browser console has no blocking JavaScript errors.

## Test with another person
Ask a friend to clone or download the public GitHub repository and run `docker compose up --build`. Ask them to try the full flow without your help. Fix any setup problems before submitting.
