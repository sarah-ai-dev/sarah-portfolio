# دليل الرفع والتفعيل — ملف سارة خالد على GitHub

> **حالة العمل:** الملفات جاهزة لكنها **لم تُنشر بعد**. لم يكن لدي وصول إلى حسابك على GitHub، لذلك لم أرفع شيئاً ولم أتحقق من موقع منشور. اتبعي الخطوات أدناه، ثم استخدمي قائمة التحقق في النهاية.

## محتويات المجلد

```
sarah-github-portfolio/
├── START_HERE_AR.md          ← هذا الدليل
├── FINAL_REVIEW_AR.md        ← المراجعة النهائية
├── set-username.sh           ← (طُبّق بالفعل) كان يستبدل GITHUB_USERNAME باسمك
├── 1-profile-repo/           ← مستودع الملف الشخصي (README)
│   ├── README.md
│   ├── assets/               (banner.svg, divider.svg)
│   └── projects/             (9 صفحات تفاصيل للمشاريع)
└── 2-sarah-portfolio/        ← مستودع الموقع التفاعلي
    ├── index.html
    ├── style.css
    ├── script.js
    ├── data/portfolio-data.js   ← ملف بيانات المشاريع والمحتوى
    ├── assets/                  (favicon.svg, Sarah-Khaled-CV.pdf, previews/)
    └── README.md
```

## الخطوة 1 — اسم المستخدم (تم)

اسم المستخدم الذي زوّدتِني به هو `sarah-ai-dev`، وقد طُبّق على كل الملفات (README وصفحات المشاريع وبيانات الموقع). لا يوجد شيء تفعلينه هنا، لكن تأكدي أن حسابك فعلاً `github.com/sarah-ai-dev`؛ إن كان اسم حسابك مختلفاً فاستبدلي `sarah-ai-dev` بالاسم الصحيح في الملفات (بحث واستبدال في كل الملفات).

## الخطوة 2 — السيرة الذاتية (تم)

أُضيف ملف السيرة الذاتية إلى `2-sarah-portfolio/assets/Sarah-Khaled-CV.pdf`، ويظهر زر **Download CV** في الموقع وفي الـ README. **تنبيه خصوصية:** السيرة تحتوي رقم هاتفك وبريدك الإلكتروني، وبعد النشر في مستودع عام سيكون الملف متاحاً لأي شخص. إن لم تريدي ذلك فأزيلي هذه البيانات من النسخة المرفوعة، أو احذفي السطر `cvFile` من `data/portfolio-data.js` مع زر الـ README.

## الخطوة 3 — مستودع الملف الشخصي

1. في GitHub: **+ ← New repository**.
2. **Repository name** = اسم مستخدمك **بالضبط**: `sarah-ai-dev`.
3. اجعليه **Public**. لا تفعّلي «Add a README file».
4. بعد الإنشاء اضغطي **uploading an existing file**.
5. ارفعي **محتويات** المجلد `1-profile-repo` (أي `README.md` ومجلدي `assets` و`projects`)، وليس المجلد نفسه.
6. اضغطي **Commit changes**.

> **مهم:** إن ظهرت لك رسالة أن مستودعاً بهذا الاسم موجود مسبقاً، فلا ترفعي فوقه قبل أن تراجعي محتواه، حتى لا تُستبدل ملفات موجودة.

بعد الرفع يظهر الـ README تلقائياً أعلى صفحة حسابك (`github.com/sarah-ai-dev`).

> رفع **المجلدات** بالسحب والإفلات يعمل من متصفح الحاسوب. من الجوال لا يمكن رفع مجلدات عبر الموقع؛ استخدمي حاسوباً أو `github.dev` أو الأوامر التالية:

```bash
cd 1-profile-repo
git init -b main
git add .
git commit -m "Add profile README"
git remote add origin https://github.com/sarah-ai-dev/sarah-ai-dev.git
git push -u origin main
```

## الخطوة 4 — مستودع الموقع

1. **+ ← New repository**، الاسم بالضبط: `sarah-portfolio`، **Public**.
2. ارفعي **محتويات** `2-sarah-portfolio` (`index.html` و`style.css` و`script.js` ومجلدا `data` و`assets` وملف `README.md`).
3. **Commit changes**.

## الخطوة 5 — تفعيل GitHub Pages

1. داخل مستودع `sarah-portfolio`: **Settings ← Pages**.
2. تحت **Build and deployment**: اختاري **Source: Deploy from a branch**.
3. **Branch:** `main` و**Folder:** `/ (root)` ثم **Save**.
4. انتظري من دقيقة إلى ثلاث دقائق. سيظهر الرابط أعلى الصفحة بالشكل:

```
https://sarah-ai-dev.github.io/sarah-portfolio/
```

## الخطوة 6 — قائمة التحقق (لا تعتبري العمل منشوراً قبل إتمامها)

- [ ] صفحة `github.com/sarah-ai-dev` تعرض البنر والـ README.
- [ ] زر **Portfolio Website** في الـ README يفتح الموقع.
- [ ] زر **View Project** في كل بطاقة يفتح صفحة تفاصيل المشروع.
- [ ] في الموقع: النافذة المنبثقة تفتح لكل مشروع، وزر اللغة يبدّل إلى العربية (اتجاه من اليمين لليسار)، وزر الوضع الفاتح/الداكن يعمل.
- [ ] الرابط `https://sarah-ai-dev.github.io/sarah-portfolio/#project=kidsmooddetection` يفتح نافذة المشروع مباشرة.
- [ ] رابط LinkedIn ورابط SpongeAR وزر Download CV تعمل.
- [ ] بطاقات الإحصائيات (GitHub Stats) تظهر. هذه خدمة طرف ثالث وقد تتأخر أو تتعطل أحياناً؛ إن لم تظهر فاحذفي قسم «GitHub Stats» من الـ README.

## ما يمكنك إضافته لاحقاً

| ما تريدين إضافته | أين |
|---|---|
| البريد الإلكتروني | `config.email` في `data/portfolio-data.js` |
| صور المشاريع | ضعيها في `assets/previews/` ثم `image: "assets/previews/الصورة.png"` للمشروع |
| رابط كود مشروع | `repo: "https://github.com/sarah-ai-dev/المستودع"` — **فقط** بعد وجود المستودع فعلاً |
| تاريخ شهادة ورابطها | `date` و`url` للشهادة — **فقط** بعد التحقق منها |
| مشروع جديد | انسخي كائناً من مصفوفة `projects` وغيّري `id` والنصوص |

لتثبيت المستودعين في صفحتك: من صفحة حسابك اضغطي **Customize your pins**.
