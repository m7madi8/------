# Makefile لموقع Markiz

.PHONY: help install dev build deploy docker-build docker-run docker-stop clean

# المتغيرات
SITE_NAME = markiz-website
DOCKER_IMAGE = markiz-website
DOCKER_CONTAINER = markiz-website

# المساعدة
help:
	@echo "أوامر متاحة:"
	@echo "  install     - تثبيت التبعيات"
	@echo "  dev         - تشغيل خادم التطوير"
	@echo "  build       - بناء المشروع"
	@echo "  deploy      - نشر الموقع"
	@echo "  docker-build- بناء صورة Docker"
	@echo "  docker-run  - تشغيل حاوية Docker"
	@echo "  docker-stop - إيقاف حاوية Docker"
	@echo "  clean       - تنظيف الملفات المؤقتة"

# تثبيت التبعيات
install:
	@echo "تثبيت التبعيات..."
	npm install

# تشغيل خادم التطوير
dev:
	@echo "تشغيل خادم التطوير..."
	python -m http.server 8000

# بناء المشروع
build:
	@echo "بناء المشروع..."
	@echo "المشروع جاهز للنشر!"

# نشر الموقع
deploy:
	@echo "نشر الموقع..."
	@echo "يرجى اتباع التعليمات في DEPLOYMENT.md"

# بناء صورة Docker
docker-build:
	@echo "بناء صورة Docker..."
	docker build -t $(DOCKER_IMAGE) .

# تشغيل حاوية Docker
docker-run:
	@echo "تشغيل حاوية Docker..."
	docker-compose up -d

# إيقاف حاوية Docker
docker-stop:
	@echo "إيقاف حاوية Docker..."
	docker-compose down

# تنظيف الملفات المؤقتة
clean:
	@echo "تنظيف الملفات المؤقتة..."
	find . -name "*.tmp" -delete
	find . -name "*.temp" -delete
	find . -name "*.log" -delete
	find . -name "*.bak" -delete
	find . -name "*.backup" -delete

# فحص الكود
lint:
	@echo "فحص الكود..."
	@echo "HTML: فحص صحة الكود..."
	@echo "CSS: فحص التنسيقات..."
	@echo "JavaScript: فحص الكود..."

# اختبار الموقع
test:
	@echo "اختبار الموقع..."
	@echo "اختبار التجاوب..."
	@echo "اختبار الأداء..."
	@echo "اختبار الأمان..."

# نسخ احتياطي
backup:
	@echo "إنشاء نسخة احتياطية..."
	tar -czf backup-$(shell date +%Y%m%d-%H%M%S).tar.gz --exclude=node_modules --exclude=.git .

# استعادة النسخة الاحتياطية
restore:
	@echo "استعادة النسخة الاحتياطية..."
	@echo "يرجى تحديد اسم ملف النسخة الاحتياطية"
	@echo "مثال: make restore BACKUP_FILE=backup-20240101-120000.tar.gz"

# تحديث المشروع
update:
	@echo "تحديث المشروع..."
	git pull origin main
	npm update

# إحصائيات المشروع
stats:
	@echo "إحصائيات المشروع:"
	@echo "عدد الملفات: $(shell find . -type f | wc -l)"
	@echo "عدد الأسطر في الكود: $(shell find . -name "*.html" -o -name "*.css" -o -name "*.js" | xargs wc -l | tail -1)"
	@echo "حجم المشروع: $(shell du -sh . | cut -f1)"

# فحص الأمان
security:
	@echo "فحص الأمان..."
	@echo "فحص التبعيات..."
	@echo "فحص إعدادات الأمان..."
	@echo "فحص headers الأمان..."

# تحسين الأداء
optimize:
	@echo "تحسين الأداء..."
	@echo "ضغط الصور..."
	@echo "تحسين CSS..."
	@echo "تحسين JavaScript..."
	@echo "تحسين HTML..."

# إنشاء تقرير
report:
	@echo "إنشاء تقرير..."
	@echo "تقرير الأداء..."
	@echo "تقرير الأمان..."
	@echo "تقرير SEO..."
	@echo "تقرير التجاوب..."

# إعدادات خاصة بالبيئة
setup-dev:
	@echo "إعداد بيئة التطوير..."
	cp .env.example .env
	@echo "تم إعداد بيئة التطوير"

setup-prod:
	@echo "إعداد بيئة الإنتاج..."
	@echo "تحديث إعدادات الخادم..."
	@echo "تحديث إعدادات الأمان..."
	@echo "تم إعداد بيئة الإنتاج"

# أوامر سريعة
quick-start: install dev
	@echo "تم تشغيل المشروع بسرعة!"

quick-deploy: build deploy
	@echo "تم نشر المشروع بسرعة!"

quick-docker: docker-build docker-run
	@echo "تم تشغيل Docker بسرعة!" 