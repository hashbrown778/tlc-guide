// Privacy policy page
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-bg text-dark">
      <div className="max-w-2xl mx-auto px-6 py-16">

        <a href="/" className="text-sm text-muted hover:text-dark transition-colors mb-10 inline-block">
          ← Back to TLC Exam Prep
        </a>

        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted text-sm mb-10">Last updated: May 2026</p>

        <div className="space-y-8 text-base leading-relaxed">

          <section>
            <h2 className="font-bold text-lg mb-2">What we collect</h2>
            <p>
              TLC Exam Prep collects only the information needed to process your purchase —
              your name, email address, and payment details. Payment is handled by Stripe.
              We never see or store your card number, CVV, or billing information.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">How we use it</h2>
            <p>
              Your email is used to deliver your purchase and to send order updates.
              If you signed up for free practice questions, we may email you about product
              improvements or study tips. You can opt out at any time by replying "unsubscribe"
              to any email.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">What we do not do</h2>
            <p>
              We do not sell, rent, or share your personal information with third parties
              for marketing purposes. We do not track you across other websites.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Third-party services</h2>
            <p>
              We use Stripe for payment processing. Stripe has its own privacy policy and
              security practices. We use an email service provider to deliver practice
              questions and order confirmations.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-lg mb-2">Contact</h2>
            <p>
              Questions about this policy? Email us at{' '}
              <a href="mailto:tlcguidetlc@gmail.com" className="underline hover:text-navy transition-colors">
                tlcguidetlc@gmail.com
              </a>
              . We respond within 24 hours.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
