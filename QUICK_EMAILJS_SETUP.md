# 🚀 Quick EmailJS Setup (5 Minutes)

## 📋 What You Need To Do

### 1️⃣ Go to EmailJS
👉 https://www.emailjs.com/ → **Sign Up** (FREE)

### 2️⃣ Add Gmail Service
- Dashboard → **Email Services** → **Add New Service**
- Choose **Gmail**
- Connect **sriramsrit.2002@gmail.com**
- **Copy Service ID** ✏️ (looks like: `service_abc123`)

### 3️⃣ Create Template
- Dashboard → **Email Templates** → **Create New Template**
- **Subject:** `New Career Application - {{position}}`
- **Body:** Copy from `EMAILJS_SETUP.md` (Step 3)
- **To Email:** `{{to_email}}`
- **Copy Template ID** ✏️ (looks like: `template_xyz789`)

### 4️⃣ Get Public Key
- Dashboard → **Account** → **General**
- **Copy Public Key** ✏️ (looks like: `L9Jk2mX8pQrT5nY`)

### 5️⃣ Update Code
Open `src/pages/Career.tsx` (line 173-177) and replace:

```typescript
const response = await emailjs.send(
  "YOUR_SERVICE_ID",      // ← Replace with your Service ID
  "YOUR_TEMPLATE_ID",     // ← Replace with your Template ID
  templateParams,
  "YOUR_PUBLIC_KEY"       // ← Replace with your Public Key
);
```

**Save the file!**

---

## ✅ Test It

```bash
npm run dev
```

Visit http://localhost:5173/career and submit a job application!

Check **sriramsrit.2002@gmail.com** for the email! 📧

---

## 📝 What You Get

**Email to:** sriramsrit.2002@gmail.com

Contains:
- Position applied for
- Applicant name, email, phone
- Qualification, experience
- Current designation & city
- Real estate experience
- On-site availability

---

## 🎯 Why EmailJS?

- ✅ No backend needed
- ✅ Works with `npm run dev`
- ✅ No Vercel required
- ✅ Free (200 emails/month)
- ✅ Takes 5 minutes to setup

---

## 🆘 Need Help?

Read the detailed guide: **`EMAILJS_SETUP.md`**

---

**That's it! Simple and works perfectly!** 🎉

