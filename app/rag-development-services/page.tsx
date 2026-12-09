import { AIServicePage, aiServiceMetadata } from "@/components/ai-services/AIServicePage";

const SLUG = "rag-development-services";

export const metadata = aiServiceMetadata(SLUG);

export default function Page() {
  return <AIServicePage slug={SLUG} />;
}
