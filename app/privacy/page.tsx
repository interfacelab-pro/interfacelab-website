import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/en/privacy";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(privacy.meta);

export default function PrivacyPage() {
  return <LegalPage {...privacy} />;
}
