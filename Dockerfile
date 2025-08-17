# استخدام صورة Nginx خفيفة
FROM nginx:alpine

# تثبيت أدوات إضافية
RUN apk add --no-cache \
    curl \
    wget \
    certbot \
    certbot-nginx

# نسخ ملفات الموقع
COPY . /usr/share/nginx/html/

# نسخ إعدادات Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# إنشاء مجلد للشهادات
RUN mkdir -p /etc/nginx/ssl

# تعيين الصلاحيات
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# فتح المنافذ
EXPOSE 80 443

# تشغيل Nginx
CMD ["nginx", "-g", "daemon off;"] 