// Contact page
export default function Contact() {
  return (
    <div className="min-h-screen bg-bg text-dark">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <a href="/" className="text-sm text-muted hover:text-dark transition-colors mb-10 inline-block">
          ← Back to TLC Exam Prep
        </a>

        <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
        <p className="text-muted text-sm mb-10">We respond within 24 hours.</p>

        <div className="space-y-8 text-base leading-relaxed">

          <section>
            <h2 className="font-bold text-lg mb-2">Email</h2>
            <p>
              The best way to reach us is by email:{' '}
              <a href="mailto:tlcguidetlc@gmail.com" className="underline hover:text-navy transition-colors">
                tlcguidetlc@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Refunds</h2>
            <p>
              Need a refund? Email us with the subject line "Refund Request" and the email
              address you used to purchase. See our{' '}
              <a href="/refund-policy" className="underline hover:text-navy transition-colors">
                refund policy
              </a>{' '}
              for details.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Content questions</h2>
            <p>
              Found an error or have a question about a practice question? Email us and we
              will get back to you within 24 hours.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Everything else</h2>
            <p>
              For any other questions, just email us. We are a small team and we read every
              message.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
