<div align="center">

# Mawtin CRM

**Real estate CRM with real-time notifications and an AI assistant**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_CRM-0B4F4A?style=for-the-badge)](https://mawtin-estates-crm.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)

</div>

---

A real estate company manages its clients, properties, deals, viewings, and interactions in one place, with an AI assistant that turns company data into reports and insights.

Built as a graduation project (Business Information Systems) by a team of 5 students, led by Bassem Essam. All demo data is fake.

---

## Demo Access

The app is login-only. Use this employee demo account:

| Email | Password | Role |
|---|---|---|
| test3@test.com | 123456 | Employee |

---

## Roles and Permissions

The app has two admin roles:

| Capability | Owner | Employee |
|---|---|---|
| View all data (clients, properties, deals, viewings, interactions) | Yes | Yes |
| Add, edit, and delete clients, properties, deals, viewings, and interactions | Yes | Yes |
| Use the AI assistant and viewing-request notifications | Yes | Yes |
| View the Admins page | Yes | Read-only |
| Add, edit, and delete admins | Yes | No |
| Edit property types | Yes | No |

These rules are enforced in the database with Supabase Row Level Security, not only hidden in the UI.

The demo account is an **Employee** account, so you can test everything except owner-only actions. The Owner account is not public to protect the demo data; it is available on request via LinkedIn or email.

Notes:
- The data is fake and open for testing. Please be considerate and avoid deleting records.
- The AI assistant uses a free-tier Gemini quota. If you see a rate-limit message, please try again later.

---

## Customer Website

The CRM works with a public website where visitors browse properties, request viewings, and contact the company. Viewing requests appear in the CRM notifications for approval.

[Visit the website](https://mawtin-estates.vercel.app/) | [Source code](https://github.com/Gradution-Project44/mawtin-real-estate-website)

---

## Screenshots

| Dashboard | Properties |
|---|---|
| ![Dashboard](https://github.com/user-attachments/assets/aa8f77be-6a6e-4cc9-a649-22741e7603c6) | ![Properties](https://github.com/user-attachments/assets/7a670fe2-9f4e-4765-af69-d27f93923f6a) |

| Deals | Viewings |
|---|---|
| ![Deals](https://github.com/user-attachments/assets/799b3a23-b34c-40d1-94fa-cebcc10a22d9) | ![Viewings](https://github.com/user-attachments/assets/4613f127-50d4-47e6-9337-a02b0d92e6d2) |

| AI Assistant | Login |
|---|---|
| ![AI Assistant](https://github.com/user-attachments/assets/547a42cf-f961-4afb-ac2f-a1a0e8a4c65d) | ![Login](https://github.com/user-attachments/assets/7bf0237a-25da-4077-90d3-cc713529a88a) |

---

## Features

**Core CRM**
- Manage clients, properties, deals, viewings, and interactions with add, edit, delete, and search (Arabic-aware matching)
- Dashboard with key metrics and charts: deals over time, deals by stage, and properties by type
- Detail pages for a single client (viewings and interactions) and a single property
- Multiple property images uploaded to Supabase Storage
- CSV export from every table
- Loading skeletons, a custom 404 page, and a light/dark theme

**Roles and security**
- Supabase Auth with role-based access: owner and employee admins
- Row Level Security (RLS) policies on all tables
- Admin deletion flow that reassigns the deleted admin's records to another admin

**Website integration**
- Viewing requests and contact messages from the company's customer website arrive in the CRM
- A notifications bell with a live pending count (Supabase Realtime) where an admin can approve, reject, or edit a request

**AI assistant**
- A chat page where admins ask for sales reports, property reports, and client-notes analysis, in Arabic or English
- Powered by Gemini through a Supabase Edge Function using **tool calling**: figures are computed in code, not by the model
- The function runs with the asking admin's own token, so RLS applies to every tool
- Private conversation history per admin, Markdown replies, error handling with retry, and a fallback across several models when one hits its limit

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router |
| Backend | Supabase: PostgreSQL, Auth, Realtime, Storage, Edge Functions |
| AI | Google Gemini API with tool calling |
| Tools | Yarn, Git, VS Code, Postman |
| Deployment | Vercel (frontend), Supabase (backend) |

---

## Architecture

```mermaid
flowchart LR
    A[React + TypeScript app] -->|Auth, queries, Storage| B[(Supabase<br/>PostgreSQL + RLS)]
    A -->|Realtime subscription| B
    A -->|Chat message + user token| C[Edge Function]
    C -->|Tool calls under user's RLS| B
    C -->|Prompt + tools| D[Gemini API]
    E[Customer website] -->|Viewing requests, contact messages| B
```

---

## Database

Main entities: **Admin, Clients, Properties, PropertyTypes, Deals, Viewings, Interactions**, plus **Conversations** and **Messages** for the AI assistant's chat history.

---

## Getting Started

**Prerequisites:** Node.js, Yarn, and a Supabase project.

```bash
# 1. Clone the repository
git clone https://github.com/Gradution-Project44/crm-system-for-real-estate.git
cd crm-system-for-real-estate

# 2. Install dependencies
yarn install

# 3. Create a .env file (see below), then start the dev server
yarn dev
```

**Environment variables** (`.env`)

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

**Supabase setup**
- Create the tables listed in [Database](#database) and enable RLS with the project's policies
- Create a public Storage bucket named `property-images`
- Enable Realtime for the `Viewings` table (Database > Publications)
- For the AI assistant, deploy the chatbot Edge Function and add the secret `GEMINI_API_KEY` in Supabase Edge Functions secrets

Never commit your keys or the `.env` file.

---

## Author

**Bassem Essam**, Team Lead and main developer
[LinkedIn](https://www.linkedin.com/in/bassem-elgayar-8ba2b41aa) | [GitHub](https://github.com/bassemessam632-svg)
