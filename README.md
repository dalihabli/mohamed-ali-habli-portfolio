# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/bcbe604e-157b-45cd-a82b-c7d2a1005b42

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/bcbe604e-157b-45cd-a82b-c7d2a1005b42) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/bcbe604e-157b-45cd-a82b-c7d2a1005b42) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

## Setting Up EmailJS for Contact Form

To receive email notifications when users submit the contact form, follow these steps:

1. **Create an EmailJS Account**
   - Go to [EmailJS](https://www.emailjs.com/) and sign up for a free account
   - Verify your email address

2. **Create an Email Service**
   - In your EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Select your email provider (Gmail, Outlook, etc.)
   - Follow the authentication steps

3. **Create an Email Template**
   - Go to "Email Templates"
   - Click "Create New Template"
   - Design your email template with the following variables:
     - `{{from_name}}` - The name of the person who submitted the form
     - `{{from_email}}` - The email address of the person who submitted the form
     - `{{message}}` - The message content from the form

4. **Update Your Contact Form Code**
   - Open `src/components/ContactSection.tsx`
   - Replace the placeholder values with your actual EmailJS credentials:
     ```typescript
     const serviceId = 'YOUR_SERVICE_ID'; // Replace with your service ID
     const templateId = 'YOUR_TEMPLATE_ID'; // Replace with your template ID
     const userId = 'YOUR_USER_ID'; // Replace with your user ID (public key)
     ```

5. **Test the Form**
   - Run your application
   - Fill out and submit the contact form
   - Check your email to confirm you received the message

The free tier of EmailJS allows 200 emails per month, which should be sufficient for most portfolio websites.
