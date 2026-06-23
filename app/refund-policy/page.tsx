// Refund policy page
export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-bg text-dark">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <a href="/" className="text-sm text-muted hover:text-dark transition-colors mb-10 inline-block">
          ← Back to TLC Exam Prep
        </a>

        <h1 className="text-3xl font-bold mb-2">Refund Policy</h1>
        <p className="text-muted text-sm mb-10">Last updated: May 2026</p>

        <div className="space-y-8 text-base leading-relaxed">

          <section>
            <h2 className="font-bold text-lg mb-2">24-hour refund window</h2>
            <p>
              You may request a full refund within 24 hours of your purchase. No explanation
              needed — just email us and we will process your refund promptly.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">After 24 hours</h2>
            <p>
              Because this is a digital download that is delivered immediately, we are unable
              to offer refunds after the 24-hour window has passed. If you have a problem with
              your purchase, email us and we will do our best to help.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">How to request a refund</h2>
            <p>
              Email us at{' '}
              <a href="mailto:tlcguidetlc@gmail.com" className="underline hover:text-navy transition-colors">
                tlcguidetlc@gmail.com
              </a>{' '}
              with the subject line "Refund Request" and the email address you used to purchase.
              We will confirm and process it within 24 hours. Refunds return to your original
              payment method via Stripe.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Questions?</h2>
            <p>
              If you are unsure whether you are within the refund window, just email us.
              We respond within 24 hours.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
