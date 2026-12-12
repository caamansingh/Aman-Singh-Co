import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { firm } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice" intro="How information submitted through this website is handled." icon="audit" />
      <Container className="py-16 sm:py-20">
        <div className="card max-w-3xl space-y-5 text-[17px] leading-relaxed sm:p-10">
        <p>
          Details shared through the enquiry form - name, business name, email, contact number and the description of
          your requirement - are used only to respond to your enquiry.
        </p>
        {firm.web3formsKey && (
          <p>
            The enquiry form is delivered to the firm&rsquo;s email by Resend, an email delivery service, or by
            Web3Forms, a form delivery service, as a backup. They process these details for that purpose.
          </p>
        )}
        <p>
          They are not sold.{firm.web3formsKey ? " Apart from the delivery services named above, they" : " They"} are not
          shared except where the law requires. They are kept only as long as needed to respond and to meet professional
          record-keeping obligations.
        </p>
        {firm.whatsapp && <p>If you message the firm on WhatsApp, WhatsApp processes that message under its own terms. A question typed in the help assistant can also be placed in a WhatsApp message; it reaches the firm only when you press send there.</p>}
        <p>Calculator inputs are processed in your browser and are not sent to or stored by the firm.</p>
        <p>To ask for your details to be corrected or deleted, contact the firm using the details on the contact page.</p>
        </div>
      </Container>
    </>
  );
}
