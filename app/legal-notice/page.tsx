import { LegalPage } from "@/components/LegalPage";
import { legalNotice } from "@/content/en/legal-notice";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(legalNotice.meta);

export default function LegalNoticePage() {
  return <LegalPage {...legalNotice} />;
}
