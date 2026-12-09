import { AIServicePage, aiServiceMetadata } from "@/components/ai-services/AIServicePage";

const SLUG = "corporate-ai-training";

export const metadata = aiServiceMetadata(SLUG);

export default function Page() {
  return <AIServicePage slug={SLUG} />;
}
