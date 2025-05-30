import { PageContainer } from "@/components/global/pageContainer";
import { CreateWorkflow } from "@/components/workflows/create";

export default function Workflows() {
  return (
    <PageContainer>
      <div class="h-[calc(100vh-48px)] w-full">
        <CreateWorkflow />
      </div>
    </PageContainer>
  );
}
