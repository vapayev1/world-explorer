# 🌍 WorldExplorer — Dunyo Davlatlari Ma'lumotlar Platformasi

**WorldExplorer** — butun dunyo bo'yicha 250+ davlat haqida mukammal va vizual tarzda ma'lumot beruvchi zamonaviy dasturiy platforma. Foydalanuvchilar davlatlar haqida aholi, maydon, qit'a, rasmiy va mahalliy nomlar, tillar, valyutalar va chegaradosh qo'shni mamlakatlar haqida batafsil ma'lumot olishlari mumkin.

## 🛠 Ishlatilgan Texnologiyalar
- **React 19 & Vite 6**: Yuqori tezlikda ishlovchi Client-Side Single Page Application.
- **TypeScript**: Mukammal va xavfsiz ma'lumot tuzilmalari (Type-safety).
- **Tailwind CSS v4**: Moslashuvchan, responsive va estetik ko'rinishdagi dizayn.
- **Lucide Icons**: Chiroyli va minimalist ikonalar to'plami.
- **REST Countries API**: Davlatlar haqidagi asboblar va barcha yangi global ma'lumotlar manbasi (bepul, API key talab qilmaydi).

## 🚀 Asosiy Imkoniyatlar va Sahifalar
1. **Bosh Sahifa (`/`)**:
   - Dunyoning barcha 250+ davlatlari ro'yxati (Grid ko'rinishida).
   - Dunyo davlatlarini tezkor qidiruv (Debounce optimizatsiyasi bilan, 250ms delay).
   - Qit'alar bo'yicha filtrlash (Barchasi, Osiyo, Yevropa, Amerika, Afrika, Okeaniya).
   - Turli mezonlar bo'yicha saralash (Alifbo tartibida A-Z/Z-A, aholi soni va umumiy maydoni bo'yicha).
2. **Batafsil Ma'lumotlar Sahifasi (`/country/[cca3]`)**:
   - Har bir mamlakatning rasmiy va qisqa kodlari, katta hajmdagi bayrog'i.
   - Statistika kartalari (Aholi, Maydon, Poytaxt, Mintaqa, Tillar va Valyutalar).
   - Chegaradosh qo'shni davlatlar belgilari (Bosilganda o'sha davlat sahifasiga tezkor o'tish).
3. **Sevimlilar Sahifasi (`/favorites`)**:
   - Foydalanuvchi tanlagan sevimli davlatlar ro'yxati (`localStorage` yordamida brauzerda saqlanadi).
   - Sevimlilarni birgina tugma orqali tozalash va tahrirlash imkoniyati.
4. **Tungi / Kunduzgi Rejim (Dark/Light Mode Toggle)**:
   - To'liq qo'llab-quvvatlangan ko'zga qulay qorong'u rejim va tanlovni eslab qolish.

## ⚙️ Loyihani Mahalliy Kompyuterda Ishga Tushirish

1. **Kutubxonalarni o'rnatish**:
   ```bash
   npm install
   ```

2. **Dasturni ishlab chiqish (Development) rejimida yoqish**:
   ```bash
   npm run dev
   ```
   Dastur brauzerda `http://localhost:3000` manzilida ishga tushadi.

3. **Loyiha kodini tekshirish (Linting)**:
   ```bash
   npm run lint
   ```

4. **Production uchun dasturni yig'ish (Build)**:
   ```bash
   npm run build
   ```

---
*Loyiha Next.js built-in navigatsiyasini va React dynamic router tizimini to'liq simulyatsiya qilgan holda, frame-iframe ichida yoki istalgan hosting servisida 404 xatoliklarsiz ishlashini ta'minlash uchun Hash-Routing asosida bunyod etildi.*
