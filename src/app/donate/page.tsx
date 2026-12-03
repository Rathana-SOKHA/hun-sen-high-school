import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DonationChooser } from "@/components/donation-chooser";
import donationQrCode from "@/assets/qr.jpg";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Choose how you would like to support students and school life at Hun Sen Phnom Kravanh High School.",
};

const donationPurposes = [
  {
    title: "Student scholarships and support",
    description: "Help support students’ learning needs and opportunities.",
  },
  {
    title: "Books and school supplies",
    description: "Contribute to books, stationery, and other learning materials.",
  },
  {
    title: "Classrooms and facilities",
    description: "Support safe, well-equipped classrooms and learning spaces.",
  },
  {
    title: "Sports and student activities",
    description: "Help provide resources for sports and student activities.",
  },
  {
    title: "General school support",
    description: "Give the school flexibility to direct support where it is most needed.",
  },
];

export default function DonatePage() {
  return (
    <main className="inner-page">
      <div className="container inner-hero donation-hero">
        <div className="inner-hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" />Support our school</p>
          <h1>Help students learn and thrive.</h1>
          <p>Choose a school-approved purpose and preview an amount, then use the mobile payment QR code below to donate.</p>
          <Link href="#donation-options" className="button button-green">
            Explore donation options <span className="arrow arrow-light" aria-hidden="true">↓</span>
          </Link>
        </div>
        <aside className="donation-hero-visual" aria-label="Your support helps learning, resources, and student activities">
          <p className="eyebrow">A stronger school community</p>
          <strong>Every contribution can support a meaningful part of school life.</strong>
          <div className="donation-hero-tags" aria-hidden="true">
            <span>LEARNING</span>
            <span>RESOURCES</span>
            <span>OPPORTUNITY</span>
          </div>
        </aside>
      </div>

      <div className="container inner-body donation-body">
        <section className="donation-section" id="donation-options" aria-labelledby="donation-options-title">
          <div className="section-heading donation-heading">
            <div>
              <p className="eyebrow">Choose a purpose</p>
              <h2 id="donation-options-title">What would you like to support?</h2>
            </div>
            <p>Select a purpose and amount to preview your donation. This page does not collect or process payments.</p>
          </div>
          <DonationChooser purposes={donationPurposes} />
        </section>

        <section className="donation-payment" aria-labelledby="donation-payment-title">
          <div className="donation-payment-copy">
            <p className="eyebrow">Mobile payment</p>
            <h2 id="donation-payment-title">Scan the QR code to donate</h2>
            <p>Open your mobile banking app and scan the code. Check the recipient name and amount shown in your app before confirming the payment.</p>
            <dl className="donation-example-details">
              <div>
                <dt>Recipient</dt>
                <dd>Verify the recipient name in your banking app</dd>
              </div>
              <div>
                <dt>Amount</dt>
                <dd>Set or confirm the amount in your banking app</dd>
              </div>
              <div>
                <dt>Donation purpose</dt>
                <dd>If available, add your selected purpose as a payment note</dd>
              </div>
            </dl>
          </div>
          <figure className="donation-qr-card">
            <figcaption className="eyebrow">Scan with mobile banking</figcaption>
            <div className="donation-qr-frame">
              <Image src={donationQrCode} alt="Mobile payment QR code for school donations" unoptimized />
            </div>
            <p>Confirm the recipient and payment amount in your app before approving.</p>
          </figure>
        </section>
      </div>
    </main>
  );
}
