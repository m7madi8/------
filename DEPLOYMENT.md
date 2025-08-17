# دليل نشر الموقع

هذا الدليل يوضح كيفية نشر موقع Markiz على منصات مختلفة.

## النشر على GitHub Pages

### 1. إعداد المستودع

```bash
# Clone المستودع
git clone https://github.com/yourusername/markiz-website.git
cd markiz-website

# إضافة الملفات
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. تفعيل GitHub Pages

1. اذهب إلى إعدادات المستودع على GitHub
2. ابحث عن "Pages" في القائمة الجانبية
3. اختر "Deploy from a branch"
4. اختر فرع "main"
5. اختر مجلد "/ (root)"
6. اضغط "Save"

### 3. الوصول للموقع

بعد بضع دقائق، سيكون الموقع متاحاً على:
`https://yourusername.github.io/markiz-website`

## النشر على Netlify

### 1. رفع الملفات

```bash
# تأكد من أن جميع الملفات جاهزة
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. إعداد Netlify

1. اذهب إلى [netlify.com](https://netlify.com)
2. اضغط "New site from Git"
3. اختر GitHub واختر المستودع
4. اترك الإعدادات الافتراضية
5. اضغط "Deploy site"

### 3. إعدادات إضافية

```toml
# netlify.toml
[build]
  publish = "."
  command = ""

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## النشر على Vercel

### 1. إعداد Vercel

1. اذهب إلى [vercel.com](https://vercel.com)
2. اضغط "New Project"
3. اختر المستودع من GitHub
4. اترك الإعدادات الافتراضية
5. اضغط "Deploy"

### 2. إعدادات مخصصة

```json
// vercel.json
{
  "version": 2,
  "builds": [
    {
      "src": "*.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## النشر على Firebase Hosting

### 1. تثبيت Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. تسجيل الدخول

```bash
firebase login
```

### 3. تهيئة المشروع

```bash
firebase init hosting
```

### 4. إعدادات firebase.json

```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

### 5. النشر

```bash
firebase deploy
```

## النشر على خادم تقليدي

### 1. رفع الملفات

```bash
# رفع جميع الملفات إلى مجلد public_html
scp -r ./* user@your-server:/var/www/html/
```

### 2. إعدادات Apache

```apache
# .htaccess
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [QSA,L]

# تحسين الأداء
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

### 3. إعدادات Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # تحسين الأداء
    location ~* \.(css|js|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## تحسينات ما بعد النشر

### 1. تحسين SEO

- أضف Google Analytics
- أضف Google Search Console
- تحقق من سرعة الموقع

### 2. تحسين الأمان

- إضافة HTTPS
- إضافة headers الأمان
- تفعيل CSP (Content Security Policy)

### 3. مراقبة الأداء

- إعداد مراقبة الأخطاء
- مراقبة سرعة التحميل
- تحليل حركة المرور

## استكشاف الأخطاء

### مشاكل شائعة

1. **الموقع لا يظهر**
   - تحقق من إعدادات DNS
   - تأكد من رفع جميع الملفات
   - تحقق من سجلات الخادم

2. **الصور لا تظهر**
   - تحقق من مسارات الصور
   - تأكد من رفع ملفات الصور
   - تحقق من إعدادات CORS

3. **التفاعلات لا تعمل**
   - تحقق من ملف JavaScript
   - تأكد من عدم وجود أخطاء في Console
   - تحقق من إعدادات HTTPS

### الحصول على المساعدة

إذا واجهت مشاكل في النشر:
- راجع سجلات الخادم
- تحقق من وثائق المنصة
- اطلب المساعدة من المجتمع 