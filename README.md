<div align="center">

# 🚀 Jobify AI  
### Your AI-Powered Career Companion  

Build smarter resumes, generate tailored cover letters, get industry insights,  
and practice interviews — all powered by AI.

</div>

---

## 🌟 What is Jobify AI?

**Jobify AI** is a full-stack AI application designed to help job seekers prepare **professionally and confidently** for their careers.

Instead of using generic templates or guessing what recruiters want, Jobify AI uses **real AI intelligence** to:

- Understand your industry
- Analyze your skills & experience
- Generate personalized career content
- Guide you with data-driven insights

Think of it as a **personal AI career coach** 🎯

---

## 🧠 How Jobify AI Works (High Level)

1. User signs in securely using **Clerk**
2. User completes onboarding (industry, skills, experience)
3. AI personalizes everything based on that data
4. All generated content is saved securely
5. User can revisit, improve, or regenerate anytime

Everything runs **server-side**, securely, and efficiently.

---

## ✨ Core Features (Deep Explanation)

---

### 📝 AI Cover Letter Generator

Jobify AI generates **custom cover letters** for each job application.

📌 What it considers:
- Job title
- Company name
- Job description
- User’s industry
- Experience level
- Skills
- Professional background

📌 What AI ensures:
- Professional business tone
- Relevant skills highlighted
- Company needs understood
- Concise & impactful writing
- Proper markdown formatting

📌 Bonus:
- Every cover letter is saved to the database
- Users can view, reuse, or delete them anytime

---

### 📊 AI Industry Insights Dashboard

Jobify AI doesn’t guess — it **analyzes**.

For each user’s industry, AI generates:
- 💰 Salary ranges for common roles
- 📈 Industry growth rate
- 🔥 Demand level (High / Medium / Low)
- 🧠 Top & recommended skills
- 🌍 Market outlook
- 🚀 Current industry trends

📌 Smart Optimization:
- Insights are cached in the database
- Automatically refreshed every 7 days
- Prevents unnecessary AI calls

---

### 🎯 AI Interview Practice System

Practice interviews like a pro.

📌 What happens:
- AI generates **10 technical MCQs**
- Questions are tailored to:
  - User’s industry
  - User’s skill set
- Each question includes:
  - Correct answer
  - Detailed explanation

📌 After submission:
- Score is calculated
- Wrong answers are analyzed
- AI generates a **personal improvement tip**
- Results are stored for progress tracking

This turns interview prep into a **learning system**, not just a quiz.

---

### 📄 Resume Builder + AI Improvement

Users can:
- Save resume content
- Update it anytime
- Improve individual sections using AI

📌 AI Improvements include:
- Strong action verbs
- Quantified achievements
- Industry-specific keywords
- Impact-focused language
- Cleaner & more professional tone

Perfect for turning *“worked on a project”* into  
*“delivered a scalable solution used by 10k+ users”* ✨

---

### 👤 Smart User Onboarding & Profile Management

- Secure authentication with **Clerk**
- Automatic user record creation
- Profile updates trigger:
  - Industry insight generation
  - Resume & interview personalization
- Onboarding status tracking

No manual syncing — everything is automated.

---

## 🤖 AI Technology Used

Jobify AI uses **Google Gemini (gemini-2.0-flash)** for:

- Cover letter generation
- Industry analysis
- Interview questions
- Improvement tips
- Resume enhancement

📌 Prompts are:
- Structured
- Constrained
- JSON-safe where required
- Optimized for consistent output

---

## 🛠️ Tech Stack

### Frontend
- Next.js (App Router)
- Server Actions
- Tailwind CSS

### Backend
- Prisma ORM
- PostgreSQL / MySQL
- Secure server-side logic

### Authentication
- Clerk

### AI
- Google Gemini API

---

## 🔐 Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=your_database_url

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

GEMINI_API_KEY=your_gemini_api_key


***Run Locally***

git clone https://github.com/yourusername/jobify-ai.git
cd jobify-ai
npm install
npx prisma migrate dev
npm run dev
