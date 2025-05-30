import { useParams } from "@solidjs/router";

export default function FormBuilder() {
  const params = useParams<{ formSlug: string; workspaceSlug: string }>();

  return (
    <div>
      Form {params.formSlug} : {params.workspaceSlug}
    </div>
  );
}
