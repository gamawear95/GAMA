# מבנה הפרויקט - Project Structure

```
SHOES ONLINE/
├── app/                          # Next.js App Router
│   ├── about/                    # עמוד אודות
│   │   └── page.tsx
│   ├── cart/                     # עמוד סל קניות
│   │   └── page.tsx
│   ├── contact/                  # עמוד צור קשר
│   │   └── page.tsx
│   ├── product/                  # עמוד מוצר
│   │   └── [id]/
│   │       └── page.tsx
│   ├── shop/                     # עמוד חנות
│   │   └── page.tsx
│   ├── globals.css               # סגנונות גלובליים + Tailwind
│   ├── layout.tsx                # Root layout עם RTL
│   └── page.tsx                  # דף הבית
│
├── components/                   # רכיבים לשימוש חוזר
│   ├── Navbar.tsx                # תפריט ניווט עם סמל עגלה
│   └── ProductCard.tsx           # כרטיס מוצר
│
├── context/                      # Context API
│   └── CartContext.tsx           # ניהול עגלת קניות גלובלית
│
├── data/                         # נתונים
│   └── products.ts               # רשימת מוצרים לדוגמה
│
├── types/                        # הגדרות TypeScript
│   └── index.ts                  # טיפוסים (Product, CartItem, etc.)
│
├── .gitignore
├── next-env.d.ts
├── next.config.mjs               # הגדרות Next.js (תמונות חיצוניות)
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts            # הגדרות Tailwind + פונטים עבריים
└── tsconfig.json
```

## תכונות הפרויקט

### דפים
- ✅ דף הבית - באנר, כפתור "לצפייה בכל הנעליים", מוצרים מובילים
- ✅ חנות - גריד מוצרים עם סינון מתקדם
- ✅ עמוד מוצר - תמונות, תיאור, מידות, מחיר, הוסף לעגלה
- ✅ סל קניות - פריטים, סיכום, מחיר כולל
- ✅ אודות - מידע על החנות
- ✅ צור קשר - טופס יצירת קשר

### תכונות
- ✅ RTL מלא - כל הממשק בעברית מימין לשמאל
- ✅ סינון מוצרים - לפי מותג, קטגוריה, מידה, טווח מחירים
- ✅ חיפוש טקסטואלי - בעברית
- ✅ עגלת קניות - הוספה, הסרה, שינוי כמות
- ✅ סמל עגלה - עם ספירת פריטים
- ✅ עיצוב מודרני - Tailwind CSS, רספונסיבי
- ✅ פונטים עבריים - Assistant / Heebo

