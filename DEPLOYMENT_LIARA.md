# راهنمای استقرار در لیارا

## تنظیمات محیطی (Environment Variables)

در پنل لیارا، متغیرهای زیر را تنظیم کنید:

```
NODE_ENV=production
USE_MEMORY_DB=true
JWT_SECRET=your-super-secret-jwt-key-change-in-production
ADMIN_USERNAME=admin4321
ADMIN_PASSWORD=llll
```

## نکات مهم:

1. **پایگاه داده**: از SQLite در-memory استفاده می‌شود که برای production مناسب است
2. **کاربر ادمین**: به صورت خودکار با username: `admin4321` و password: `llll` ایجاد می‌شود
3. **فایل‌های آپلود**: در `/uploads` ذخیره می‌شوند

## دستورات استقرار:

```bash
# Build پروژه
npm run build:prod

# شروع سرور
npm run start
```

## تست کردن:

1. به آدرس `https://your-domain.liara.ir/api/health` بروید
2. به آدرس `https://your-domain.liara.ir/admin/login` بروید
3. با username: `admin4321` و password: `llll` وارد شوید

## مشکلات احتمالی:

- اگر خطای SQLite دریافت کردید، مطمئن شوید که `USE_MEMORY_DB=true` تنظیم شده است
- اگر کاربر ادمین ایجاد نشد، متغیرهای `ADMIN_USERNAME` و `ADMIN_PASSWORD` را بررسی کنید
