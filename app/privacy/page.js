export const metadata = {
  title: "Privacy Policy | Starbucks Basic",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell legal-page">
      <h1 className="section-title">Privacy Policy</h1>
      <div className="legal-content">
        <p>
          This Privacy Policy describes how Starbucks Basic, a demo coffee shop
          website, handles information for basic account, order, contact, and
          admin workflows. This project is not affiliated with Starbucks
          Corporation.
        </p>

        <section>
          <h2>Information Collected</h2>
          <p>
            The demo may collect information you submit, such as name, email,
            password, menu order selections, and contact form messages.
          </p>
        </section>

        <section>
          <h2>Account Information</h2>
          <p>
            Account records include your name, email, role, password hash, and
            timestamps. Passwords are hashed before storage and are not returned
            by API responses.
          </p>
        </section>

        <section>
          <h2>Orders</h2>
          <p>
            Demo order data may include selected menu items, quantities, prices,
            totals, and order status. No payment data is collected.
          </p>
        </section>

        <section>
          <h2>Contact Messages</h2>
          <p>
            Contact submissions may include your name, email, subject, message,
            status, and submission time so an admin can review recent messages.
          </p>
        </section>

        <section>
          <h2>Cookies and Sessions</h2>
          <p>
            The site uses signed httpOnly cookies for authentication. The
            "Keep me signed in" option uses a longer-lasting signed session
            cookie and does not store sensitive auth data in localStorage.
          </p>
        </section>

        <section>
          <h2>How Data Is Used</h2>
          <p>
            Data is used to run demo login, account, ordering, contact, and
            admin features. It is not used for advertising or third-party
            payment processing in this BASIC version.
          </p>
        </section>

        <section>
          <h2>Data Security</h2>
          <p>
            The project uses password hashing, server-side session validation,
            admin-only API checks, and environment variables for secrets.
            Production deployments should still review security requirements
            before handling real users.
          </p>
        </section>

        <section>
          <h2>User Choices</h2>
          <p>
            You can update your display name, change your password, and sign
            out from the account page. Email changes are read-only in this BASIC
            version.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            Questions about this demo privacy policy can be sent through the
            contact page.
          </p>
        </section>
      </div>
    </div>
  );
}
