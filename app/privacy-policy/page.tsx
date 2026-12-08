import type { Metadata } from "next";
import Link from "next/link";
import { PLACEHOLDER, site } from "@/lib/site";
import { formatAddress } from "@/lib/contact";
import { pageMetadata, pages } from "@/lib/pages";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = pageMetadata("privacy");

/**
 * PRIVACY POLICY — DRAFT FOR CLIENT LEGAL-ADVISOR REVIEW.
 * Reflects how this website actually processes data (see lib/leads.ts,
 * lib/rate-limit.ts, lib/whatsapp.ts once built). Business-specific values
 * come from lib/site.ts and show as placeholders until confirmed.
 */

const toc = [
  ["about", "About this policy"],
  ["collect", "Information we collect"],
  ["purpose", "Why we collect it"],
  ["consent", "Your consent"],
  ["storage", "How we store and protect data"],
  ["sharing", "Sharing of information"],
  ["retention", "How long we keep data"],
  ["rights", "Your rights"],
  ["deletion", "Deletion requests"],
  ["contact", "Contact for privacy requests"],
  ["grievance", "Grievance officer"],
  ["children", "Children"],
  ["changes", "Changes to this policy"],
] as const;

export default function PrivacyPolicyPage() {
  const b = site.business;
  return (
    <>
      <section className="bg-pearl">
        <div className="container-content pt-6 pb-14 lg:pt-10 lg:pb-16">
          <Breadcrumbs
            items={[
              { label: pages.home.label, href: "/" },
              { label: pages.privacy.label, href: pages.privacy.path },
            ]}
          />
          <p className="eyebrow hero-enter mt-6 lg:mt-10">Legal</p>
          <h1 className="hero-enter-1 mt-4 text-h1">Privacy Policy</h1>
          <p className="hero-enter-2 mt-6 max-w-[42rem] text-lead text-ink-muted">
            This privacy policy explains how {site.name} collects, uses, stores and deletes the
            personal information you share with us through this website, and how you can contact
            us about your data.
          </p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <dt className="inline font-semibold text-ink">Effective date: </dt>
              <dd className="inline text-ink-muted">{PLACEHOLDER}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-ink">Last updated: </dt>
              <dd className="inline text-ink-muted">{PLACEHOLDER}</dd>
            </div>
          </dl>
          {!site.legal.privacyPolicyReviewed ? (
            <p
              role="note"
              className="mt-8 max-w-[42rem] rounded-card border border-dashed border-gold-deep/60 bg-ivory px-5 py-4 text-sm text-ink-muted"
            >
              <strong className="text-ink">Draft — pending review by the client&apos;s legal advisor.</strong>{" "}
              This policy must be reviewed and approved before the website goes live.
            </p>
          ) : null}
        </div>
      </section>

      <Section spacing="compact">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Policy contents" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Contents</p>
              <ol className="mt-4 space-y-0.5 border-l border-champagne-deep/70">
                {toc.map(([id, label], i) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="-ml-px flex min-h-11 items-center gap-3 border-l border-transparent pl-4 text-[0.9375rem] text-ink-muted transition-colors hover:border-burgundy hover:text-burgundy"
                    >
                      <span className="w-5 font-serif text-gold-deep italic">{i + 1}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <Reveal className="lg:col-span-8">
            <article className="prose-legal">
            <h2 id="about">1. About this policy</h2>
            <p>
              This website is operated by <strong>{site.name}</strong> ({b.legalName}). We respect
              your privacy and handle personal information in accordance with applicable Indian law,
              including the Digital Personal Data Protection Act, 2023 and the rules made under it,
              to the extent they apply.
            </p>
            <p>
              This policy applies only to information collected through this website. It does not
              cover third-party websites or apps you may open from it, such as WhatsApp or Google
              Maps, which have their own privacy policies.
            </p>

            <h2 id="collect">2. Information we collect</h2>
            <h3>Information you give us</h3>
            <p>When you submit an enquiry form, we collect:</p>
            <ul>
              <li>your name;</li>
              <li>your mobile number;</li>
              <li>the service you are interested in;</li>
              <li>your message, if you choose to write one;</li>
              <li>the web page from which you sent the enquiry; and</li>
              <li>the date and time of your submission and of your consent.</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li>
                <strong>Spam prevention:</strong> to limit repeated or automated submissions, we
                create a one-way, salted cryptographic hash of your IP address. Your actual IP
                address is not stored, and the hash is not saved with your enquiry. These records
                are automatically deleted shortly after they are created.
              </li>
              <li>
                <strong>Website analytics:</strong> we use Vercel Web Analytics, which does not use
                cookies, to understand overall website usage — for example, pages viewed, general
                device type and country — and to count clicks on our WhatsApp, Call and Map links
                and successful enquiry submissions. This information is aggregated and is not used
                to identify you.
              </li>
            </ul>
            <p>
              We do not use advertising cookies or third-party tracking scripts on this website.
            </p>
            <h3>When you contact us directly</h3>
            <p>
              If you message us on WhatsApp, call us or email us, we receive the information you
              choose to share through that channel.
            </p>

            <h2 id="purpose">3. Why we collect it</h2>
            <p>We use your information only to:</p>
            <ul>
              <li>respond to your enquiry and contact you about the service you asked about;</li>
              <li>notify our team promptly that a new enquiry has arrived;</li>
              <li>keep a record of enquiries received;</li>
              <li>protect the website against spam and misuse; and</li>
              <li>understand, in aggregate, how the website is used so we can improve it.</li>
            </ul>
            <p>
              We do not sell your personal information, and we do not use it for automated
              decision-making.
            </p>

            <h2 id="consent">4. Your consent</h2>
            <p>
              Our enquiry forms include a consent checkbox, which is unticked by default. We only
              accept an enquiry when you tick it to confirm that you agree to us storing your
              details and contacting you about your enquiry as described in this policy. We record
              the time at which you gave consent.
            </p>
            <p>
              You may withdraw your consent at any time by contacting us using the details in
              section 10. Withdrawing consent does not affect processing carried out before the
              withdrawal.
            </p>

            <h2 id="storage">5. How we store and protect data</h2>
            <ul>
              <li>
                Enquiries are stored in a secured cloud database (MongoDB Atlas). Hosting region:{" "}
                {PLACEHOLDER}.
              </li>
              <li>
                The website is hosted on Vercel. Data is encrypted in transit between your browser,
                our website and our database using TLS.
              </li>
              <li>
                Access to stored enquiries is restricted to authorised people who need it to
                respond to you.
              </li>
              <li>
                Enquiry text is stored and displayed as plain text only.
              </li>
            </ul>

            <h2 id="sharing">6. Sharing of information</h2>
            <p>We share personal information only where necessary:</p>
            <ul>
              <li>
                <strong>Service providers</strong> who help us run this website — Vercel (hosting
                and analytics), MongoDB (database) and Meta Platforms (WhatsApp Business Cloud API,
                used to send our team a notification containing your name, mobile number, selected
                service and the page you enquired from).
              </li>
              <li>
                <strong>With your agreement</strong>, where it is needed to deliver a service you
                have asked for — for example, sharing your requirements with a wedding vendor or,
                in matchmaking, with another family.
              </li>
              <li>
                <strong>Where required by law</strong>, or to protect our rights or the safety of
                others.
              </li>
            </ul>

            <h2 id="retention">7. How long we keep data</h2>
            <ul>
              <li>
                <strong>Enquiry records</strong> are automatically deleted from our database{" "}
                {site.legal.leadRetentionDays === 365 ? "12 months" : `${site.legal.leadRetentionDays} days`}{" "}
                after they are submitted, unless you ask us to delete them sooner.
              </li>
              <li>
                <strong>Spam-prevention records</strong> (hashed IP addresses) are automatically
                deleted after a short period, typically within about ten minutes.
              </li>
              <li>
                <strong>Enquiry notifications</strong> received on our business WhatsApp number are
                handled in line with the same 12-month period. {PLACEHOLDER} (client to confirm
                internal process).
              </li>
            </ul>

            <h2 id="rights">8. Your rights</h2>
            <p>Subject to applicable law, you may ask us to:</p>
            <ul>
              <li>tell you what personal information we hold about you;</li>
              <li>correct or update inaccurate information;</li>
              <li>delete your information;</li>
              <li>withdraw your consent; and</li>
              <li>address any grievance about how your information has been handled.</li>
            </ul>

            <h2 id="deletion">9. Deletion requests</h2>
            <p>
              To ask us to delete your enquiry, contact us using the details in section 10 and
              include your name and the mobile number you used. We may need to confirm your identity
              before acting on the request. We will respond within {PLACEHOLDER} days.
            </p>

            <h2 id="contact">10. Contact for privacy requests</h2>
            <ul>
              <li>
                <strong>Email:</strong> {b.email}
              </li>
              <li>
                <strong>Phone:</strong> {b.phoneDisplay}
              </li>
              <li>
                <strong>Address:</strong> {formatAddress()}
              </li>
            </ul>

            <h2 id="grievance">11. Grievance officer</h2>
            <p>
              If you have a concern or complaint about how your personal information has been
              handled, please contact our grievance officer:
            </p>
            <ul>
              <li>
                <strong>Name:</strong> {PLACEHOLDER}
              </li>
              <li>
                <strong>Email:</strong> {PLACEHOLDER}
              </li>
              <li>
                <strong>Address:</strong> {PLACEHOLDER}
              </li>
            </ul>
            <p>We will acknowledge and respond to grievances within {PLACEHOLDER} days.</p>

            <h2 id="children">12. Children</h2>
            <p>
              This website is intended for adults. Matchmaking enquiries should be made by adults
              seeking a partner for themselves, or by parents or guardians on behalf of an adult
              family member. We do not knowingly collect personal information from children.
            </p>

            <h2 id="changes">13. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The latest version will always be
              available on this page with its effective date. If you have any questions, please{" "}
              <Link href="/contact">contact us</Link>.
            </p>
          </article>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
