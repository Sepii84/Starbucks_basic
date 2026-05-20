export const metadata = {
  title: "Terms of Use | Starbucks Basic",
};

export default function TermsPage() {
  return (
    <div className="page-shell legal-page">
      <h1 className="section-title">Terms of Use</h1>
      <div className="legal-content">
        <p>
          These Terms of Use apply to Starbucks Basic, a demo coffee shop website
          built for basic menu, account, order, contact, and admin workflows.
          This project is not affiliated with Starbucks Corporation.
        </p>

        <section>
          <h2>Acceptance of Terms</h2>
          <p>
            By using this demo website, you agree to use it only for lawful,
            appropriate testing and demonstration purposes.
          </p>
        </section>

        <section>
          <h2>Website Use</h2>
          <p>
            You may browse pages, create a demo account, add available menu
            items to an order, submit contact messages, and use admin tools only
            when authorized.
          </p>
        </section>

        <section>
          <h2>Account Use</h2>
          <p>
            You are responsible for the information submitted through your demo
            account. Do not use real passwords that you use on other websites.
          </p>
        </section>

        <section>
          <h2>Orders</h2>
          <p>
            Orders in this BASIC version are for demonstration only. No payment,
            fulfillment, delivery, pickup, or real purchase is provided.
          </p>
        </section>

        <section>
          <h2>Admin and Demo Limitations</h2>
          <p>
            Admin features are intended for authorized demo administrators.
            Menu uploads and content management should use appropriate, safe,
            non-sensitive test data.
          </p>
        </section>

        <section>
          <h2>Intellectual Property</h2>
          <p>
            This website is a demo inspired by familiar coffee shop experiences.
            Brand names, marks, and content from real companies remain the
            property of their respective owners.
          </p>
        </section>

        <section>
          <h2>Limitation of Liability</h2>
          <p>
            The website is provided as-is for demonstration purposes. It should
            not be treated as a production retail, payment, legal, or compliance
            system.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about this demo can be sent through the contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
