import { LegalPage } from "@/components/LegalPage";
import { accessibility } from "@/content/en/accessibility";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(accessibility.meta);

export default function AccessibilityPage() {
  return <LegalPage {...accessibility} />;
}
