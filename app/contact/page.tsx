'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-warm-bg py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-warm-text-dark mb-8 text-center">
          צור קשר
        </h1>

        <div className="bg-warm-card rounded-lg shadow-sm p-8 border border-warm-taupe-light/20">
          {submitted && (
            <div className="mb-6 p-4 bg-warm-beige-light border border-warm-taupe-light/40 text-warm-text-medium rounded-lg">
              תודה! ההודעה שלך נשלחה בהצלחה. נחזור אליך בהקדם.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-warm-text-medium mb-2"
              >
                שם מלא
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-warm-taupe-light/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
                placeholder="הכנס את שמך המלא"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-warm-text-medium mb-2"
              >
                אימייל
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-warm-taupe-light/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-warm-text-medium mb-2"
              >
                הודעה
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-2 border border-warm-taupe-light/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
                placeholder="כתוב את ההודעה שלך כאן..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-warm-beige-medium transition-colors"
            >
              שלח הודעה
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-warm-taupe-light/30">
            <h2 className="text-xl font-semibold text-warm-text-dark mb-4">
              פרטי יצירת קשר נוספים
            </h2>
            <div className="space-y-2 text-warm-text-medium">
              <p>
                <strong>אימייל:</strong> info@shoes-online.co.il
              </p>
              <p>
                <strong>טלפון:</strong> 03-1234567
              </p>
              <p>
                <strong>כתובת:</strong> רחוב הרצל 123, תל אביב
              </p>
              <p>
                <strong>שעות פעילות:</strong> א'-ה' 09:00-20:00, ו' 09:00-14:00
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

