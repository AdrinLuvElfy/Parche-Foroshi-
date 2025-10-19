# راهنمای Deploy پروژه در لیارا

## مشکلات موجود و راه‌حل‌ها

### 1. مشکل اتصال به MongoDB
**مشکل:** سرور نمی‌تواند به MongoDB متصل شود
**راه‌حل:** 
- MongoDB service را در لیارا فعال کنید
- متغیر `MONGODB_URI` را در تنظیمات محیطی لیارا تنظیم کنید

### 2. تنظیمات مورد نیاز در لیارا

#### متغیرهای محیطی (Environment Variables):
```
MONGODB_URI=mongodb+srv://adrin4624:46241385a@daytoday.3ruavgr.mongodb.net/?retryWrites=true&w=majority&appName=DaytoDay
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=production
```

#### Services مورد نیاز:
- هیچ service اضافی نیاز نیست (از MongoDB Atlas استفاده می‌شود)

### 3. مراحل Deploy

1. **تنظیم متغیرهای محیطی در لیارا:**
   - وارد پنل لیارا شوید
   - به بخش "Environment Variables" بروید
   - متغیرهای زیر را اضافه کنید:
     ```
     MONGODB_URI=mongodb+srv://adrin4624:46241385a@daytoday.3ruavgr.mongodb.net/?retryWrites=true&w=majority&appName=DaytoDay
     JWT_SECRET=your-super-secret-jwt-key-change-in-production
     NODE_ENV=production
     ```

2. **Deploy مجدد پروژه:**
   - پس از تنظیم متغیرها، پروژه را دوباره deploy کنید

3. **بررسی متغیرهای محیطی:**
   - به `/api/debug` بروید تا ببینید متغیرها درست تنظیم شده‌اند

### 4. بررسی سلامت سیستم

پس از deploy، این endpoint را چک کنید:
```
GET /api/health
```

پاسخ مورد انتظار:
```json
{
  "status": "healthy",
  "mongo": 1,
  "timestamp": "2025-01-11T20:15:00.000Z"
}
```

### 5. ایجاد Admin User

پس از اتصال موفق به دیتابیس، admin user را ایجاد کنید:
```bash
npm run seed:admin
```

### 6. مشکلات رایج

- **ECONNREFUSED:** MongoDB service فعال نیست
- **Authentication failed:** متغیرهای محیطی درست تنظیم نشده‌اند
- **Port conflicts:** پورت 4000 در دسترس نیست

### 7. لاگ‌های مفید

برای بررسی لاگ‌ها در لیارا:
- به بخش Logs بروید
- خطاهای MongoDB را بررسی کنید
- وضعیت health check را چک کنید