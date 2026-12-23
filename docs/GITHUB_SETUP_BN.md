# GitHub-এ CosmoScale যোগ করার নিয়ম

## ১. প্রস্তুতি
ZIP extract করে যে ফোল্ডারের ভেতরে index.html, package.json ও src দেখা যায়, সেই ফোল্ডারটি VS Code-এ Open Folder দিয়ে খুলুন। Terminal → New Terminal-এ নিচের command দিন।

```powershell
npm run check
npm test
npm start
```

ব্রাউজারে http://localhost:5173 খুলুন। Ctrl+C দিলে local server বন্ধ হবে। কোনো node_modules বা API key লাগবে না।

## ২. নিজের GitHub repository
GitHub-এ একটি নতুন empty repository তৈরি করুন (উদাহরণ নাম cosmoscale)। যদি README বা license যুক্ত করে repository-টি non-empty করেন, আগে clone করে সেই checkout-এ export-এর files কপি করুন; force push করবেন না।

## ৩. প্রথম commit এবং push

```powershell
git init
git status
git add .
git commit -m "Initialize CosmoScale Explorer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git remote -v
git push -u origin main
```

YOUR_USERNAME এবং YOUR_REPOSITORY নিজের প্রকৃত GitHub link অনুযায়ী বদলাতে হবে। GitHub sign-in দরকার হলে নিজের VS Code/Git credential manager ব্যবহার করুন; password/token কোনো project file-এ রাখবেন না।

## ৪. ভবিষ্যতের ছোট commit
গ্রহের নতুন তথ্য যোগ করতে src/data/planets/ এবং গ্যালাক্সির ক্ষেত্রে src/data/galaxies/ ব্যবহার করুন।

```powershell
git status
git add src/data/planets/saturn.js
git commit -m "Update Saturn facts"
git push
```

নতুন record হলে তার index.js registry-টিও stage করুন। প্রতিটি কাজ শেষে test চালিয়ে ছোট, topic-specific commit করুন।

## ৫. ফ্রি GitHub Pages (ঐচ্ছিক)
GitHub repository → Settings → Pages → Source: Deploy from a branch → Branch: main, Folder: /(root) → Save। GitHub যে live URL দেখাবে, সেটিই ব্যবহার করতে হবে। এই export static হওয়ায় আলাদা backend বা build command লাগবে না। GitHub Pages-এর availability প্যাকেজ ও repository visibility অনুযায়ী ভিন্ন হতে পারে।

## লক্ষ্য রাখবেন
প্রদত্ত ZIP-এ ChatGPT Sites-এর hosting configuration বা Git credentials নেই। আপনার repository-এর সঙ্গে আগের ChatGPT Site-এর কোনো স্বয়ংক্রিয় sync নেই। Website Changes করলে নিজের GitHub repository-তে commit/push করতে হবে। শুধু data file edit করলে অনেক ক্ষেত্রে নতুন code লেখা লাগে না। নতুন planet/galaxy যোগের বিস্তারিত ADDING_BODIES.md-এ আছে।
