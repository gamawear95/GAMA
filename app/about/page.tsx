export default function AboutPage() {
  return (
    <div className="min-h-screen bg-warm-bg py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-warm-text-dark mb-8 text-center">
          אודותינו
        </h1>

        <div className="bg-warm-card rounded-lg shadow-sm p-8 space-y-6 border border-warm-taupe-light/20">
          <section>
            <h2 className="text-2xl font-semibold text-warm-text-dark mb-4">
              מי אנחנו?
            </h2>
            <p className="text-warm-text-medium leading-relaxed">
              חנות הנעליים שלנו היא המקום המושלם למצוא את הנעליים המושלמות
              עבורך. אנו מתמחים במגוון רחב של נעליים איכותיות ממותגים מובילים
              בעולם, במחירים תחרותיים.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-warm-text-dark mb-4">
              המטרה שלנו
            </h2>
            <p className="text-warm-text-medium leading-relaxed">
              המטרה שלנו היא לספק ללקוחותינו את החוויה הטובה ביותר בקניית
              נעליים אונליין. אנו מתחייבים לאיכות גבוהה, שירות לקוחות מעולה
              ומגוון רחב של מוצרים המתאימים לכל טעם וסגנון.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-warm-text-dark mb-4">
              למה לבחור בנו?
            </h2>
            <ul className="list-disc list-inside space-y-2 text-warm-text-medium">
              <li>מגוון רחב של נעליים ממותגים מובילים</li>
              <li>מחירים תחרותיים ומבצעים מיוחדים</li>
              <li>שירות לקוחות מקצועי ואדיב</li>
              <li>משלוח מהיר ואמין</li>
              <li>מדיניות החזרות נוחה</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-warm-text-dark mb-4">
              צור קשר
            </h2>
            <p className="text-warm-text-medium leading-relaxed">
              יש לך שאלות או הצעות? נשמח לשמוע ממך! צור קשר איתנו דרך{' '}
              <a
                href="/contact"
                className="text-warm-text-medium hover:text-warm-text-dark underline transition-colors"
              >
                עמוד צור קשר
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

