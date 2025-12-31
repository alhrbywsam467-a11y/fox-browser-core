// 1. مسح أي محتوى موجود في الصفحة تماماً
document.body.innerHTML = '';

// 2. تصميم الواجهة برمجياً (إضافة الـ CSS عبر JS)
const style = document.createElement('style');
style.textContent = `
    body {
        background-color: #0f172a;
        color: white;
        font-family: 'Arial', sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: 0;
    }
    .main-card {
        background: #1e293b;
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        text-align: center;
        border: 2px solid #38bdf8;
    }
    .fox-button {
        background: #38bdf8;
        color: #0f172a;
        border: none;
        padding: 12px 25px;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
        font-size: 16px;
        transition: 0.3s;
    }
    .fox-button:hover {
        background: #f1f5f9;
        transform: scale(1.05);
    }
`;
document.head.appendChild(style);

// 

// 3. إنشاء العناصر برمجياً (DOM Elements)
const container = document.createElement('div');
container.className = 'main-card';

const title = document.createElement('h1');
title.innerText = 'نظام فوكس المستقل';
title.style.color = '#38bdf8';

const description = document.createElement('p');
description.innerText = 'هذا الموقع تم بناؤه بالكامل بواسطة JavaScript دون استخدام ملفات خارجية.';

const btn = document.createElement('button');
btn.className = 'fox-button';
btn.innerText = 'تفعيل المحرك الذكي';

// 4. إضافة المنطق (Logic)
btn.onclick = function() {
    title.innerText = 'المحرك يعمل الآن 🚀';
    btn.style.backgroundColor = '#4ade80';
    btn.innerText = 'تم التشغيل';
    console.log("Fox Engine Deployed via JS Only");
};

// 5. ربط العناصر ببعضها وإظهارها في الصفحة
container.appendChild(title);
container.appendChild(description);
container.appendChild(btn);
document.body.appendChild(container);