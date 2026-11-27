# Voice-Based Doctor Appointment Booking

A small voice-first prototype for the Healthcare Access theme. It demonstrates one end-to-end flow: choose a doctor type, location, date and sample time, then confirm a demonstration booking.

## Run locally

**Option 1 — Python**
```bash
python -m http.server 8000
```
Open http://localhost:8000 in Chrome.

**Option 2 — Docker Compose (one command)**
```bash
docker compose up --build
```
Open http://localhost:8080. To stop it, press `Ctrl+C` and run `docker compose down` in the project folder.

A `docker-compose.yml` file is included for the evaluator's startup check.

## How to use
1. Open the app in Chrome.
2. Allow microphone access.
3. Choose English, Tamil, Hindi or Telugu.
4. Press **Start speaking** and answer each question.
5. Choose a sample doctor, location, date and time.
6. Say **confirm** to finish. You can also type answers as a backup.

## Voice support and limitations
- Uses the browser's built-in Web Speech API (`SpeechRecognition`) when available.
- Uses browser text-to-speech for spoken prompts.
- Browser speech recognition support and accuracy vary by browser, device, network, accent and background noise. Chrome is recommended for the demo.
- Mixed-language speech is best-effort; select the language that matches the main language you are speaking. If the app misunderstands, repeat or use the text backup.
- No API keys or external service credentials are required by this project.

## Important demo limitation
This is a student demonstration only. It uses sample information and does **not** contact hospitals, check real availability, store patient data or create real appointments. Do not enter sensitive medical information.

## Project contents
- `index.html` — app layout
- `styles.css` — responsive styling
- `app.js` — voice flow and sample booking logic
- `Dockerfile` — container setup

## GitHub publishing
Create a **public** repository on GitHub, then upload these project files. Keep the repository public while the submission is being tested.


## Technology and fallback
This prototype uses the browser Web Speech API for speech recognition and speech synthesis. It does not call an external AI model or require secret API keys. Browser support, microphone permission, network conditions and language availability affect recognition. If voice recognition is unavailable or unclear, users can type answers and replay spoken prompts. The prototype does not store user responses or contact clinics.

## Code size and ownership
The project includes the HTML interface, CSS styling, JavaScript booking flow, Dockerfile, Docker Compose configuration and documentation. Review and understand the code, make your own improvements during the hackathon, and be prepared to explain the parts you wrote. Do not claim work you did not do.
