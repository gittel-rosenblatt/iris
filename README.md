<p align="center">
  <img src="https://github.com/user-attachments/assets/abb63fd2-93b6-4621-9f92-5a3e44d1c0ec" alt="Iris Logo" width="400" >
</p>

# Iris

> A web application designed to empower visually impaired individuals to fill out online PDF forms independently and seamlessly.

## Overview

Iris is named after the part of the eye responsible for controlling the amount of light that enters the eye, as well as the flower and the Greek goddess. Iris is an accessibility-focused web application built for the Congressional App Challenge. It bridges the gap between complex digital PDF forms and visual accessibility needs.

## Mission Statement 

Our mission is to make filling out digital PDFs accessible for visually impaired users, ensuring everyone has the digital independence they deserve.

## Our Goal

Iris is dedicated to making digital forms accessible to everyone and breaking down barriers to online accessibility. We believe that navigating the internet should be equitable, stress-free, and seamless for everyone. By transforming complex digital paperwork into clean, accessible user experiences, Iris empowers visually impaired individuals to navigate essential online spaces with absolute independence and confidence.

## Why I built Iris

My father has Retinitis Pigmentosa, which is a degenerative genetic eye disease that causes loss of vision over time. There is no cure and no real cause. I was inspired to make Iris because I know he struggles immensely with filling out PDF forms online. Iris is a website that helps visually impaired people fill out forms without the struggle.

## How It Works

1. **Profile Setup:** A user creates an account, then has the option to add certain information (e.g., full name, address, etc.) to their profile. This information will be a part of the autofill feature coming out in Version 2.0. 

2. **Form Extraction:** When a PDF form is uploaded, Iris utilizes Python's PyMuPDF, as well as the Gemini API, to parse and extract form fields, questions, and required inputs.

3. **Accessible Interface:** Questions are converted into a distraction-free, single-field-at-a-time interface featuring large, clear typography.

4. **Preview & Export:** Once reviewed, the final document is exported as a completed, downloadable form.

## Technical Features & Accessibility

- **Built With:** Python, Flask, Jinja2, SQL, HTML5, CSS3, Gemini API
- **Accessibility Compliance:** Iris exceeds the WCAG AAA Standards with full support for up to 200% zoom without breaking layout responsiveness, as well as text-to-speech and voice-to-text.
- **Future Roadmap:** In future versions, Iris will have customizable font color and size.

## Running Locally

To run a local copy of Iris on your own machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/gittel-rosenblatt/iris.git
   cd iris
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   SECRET_KEY=your_flask_secret_key_here
   ```

4. **Start the application:**
   ```bash
   python app.py
   ```
   Open your browser and go to `http://127.0.0.1:5000`.

Iris is my attempt to improve online accessibility. I hope to be able to do more someday. 

Thanks for reading, and check out Iris at the [official website](https://irisforms.org)! You can also review our [Terms of Service](https://www.irisforms.org/terms) and [Privacy Policy](https://www.irisforms.org/privacy) here.

– Gittel Rosenblatt <3
