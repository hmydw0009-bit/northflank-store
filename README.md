# متجر صغير - جاهز لـ Northflank
متجر عربي كامل: 12 منتج، بحث وتصنيفات، سلة، إتمام طلب بالاسم والعنوان، توصيل 15 جنيه، الدفع عند الاستلام.

## الملفات
- `server.js` - سيرفر Express على بورت 3000، فيه `/health` و `/api/products` و `/api/orders`
- `public/index.html` - واجهة المتجر كاملة، شغالة لوحدها حتى من غير سيرفر
- `package.json` - فيه `start`
- `Dockerfile` - Node 20 Alpine

## الرفع على Northflank
1. ارفع الملفات دي على GitHub
2. اعمل حساب Northflank واربط GitHub - مجاني: خدمتين + داتابيز + 2 cron، شغال 24/7، من غير كارت
3. New project > Northflank Cloud > أقرب منطقة
4. Create service > Combined > اختار الـ repo
   - Build: Dockerfile
   - Public port: 3000
5. Create service - هيطلع لينك `*.code.run` في أقل من دقيقتين، وهو ده لينك المتجر العام اللي يفتحه أي حد

## تشغيل محلي
```
npm install
npm start
```
افتح http://localhost:3000
