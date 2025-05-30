import { Show, createSignal } from "solid-js";
import { flowBuilderStore } from "@/stores/flowBuilder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TextAreaInput } from "@/components/ui/textareaInput";
import Download from "lucide-solid/icons/download";
import Trash2 from "lucide-solid/icons/trash-2";
import Upload from "lucide-solid/icons/upload";
import { DescriptionList } from "@/components/ui/descriptionList";
import { toSentenceCase } from "@/utils/helpers";
import { toast } from "solid-sonner";

export function PropertiesPanel() {
  const [workflowName, setWorkflowName] = createSignal(flowBuilderStore.workflow.name);
  const [workflowDescription, setWorkflowDescription] = createSignal(flowBuilderStore.workflow.description || "");

  const selectedNode = () => flowBuilderStore.selectedNode;

  const updateWorkflow = () => {
    flowBuilderStore.updateWorkflow({
      name: workflowName(),
      description: workflowDescription(),
    });
  };

  const updateNodeProperty = (property: string, value: any) => {
    const node = selectedNode();
    if (!node) return;

    if (property.startsWith("data.")) {
      const dataProperty = property.replace("data.", "");
      const newData = { ...node.data, [dataProperty]: value };
      flowBuilderStore.updateNodeData(node.id, newData);
    } else {
      flowBuilderStore.updateNode(node.id, { [property]: value });
    }
  };

  const exportWorkflow = () => {
    try {
      const workflowStr = flowBuilderStore.exportWorkflow();
      const workflowJson = JSON.parse(workflowStr);
      console.log(workflowJson);

      if (!workflowJson || !workflowJson.nodes.length || !workflowJson.edges.length) {
        toast.warning("Could not export an empty workflow");
        return;
      }

      // const blob = new Blob([workflowStr], { type: "application/json" });
      // const url = URL.createObjectURL(blob);
      // const a = document.createElement("a");
      // a.href = url;
      // a.download = `${workflowName()}.json`;
      // a.click();
      // URL.revokeObjectURL(url);
    } catch (err) {
      toast.error("Error in exporting workflow");
    }
  };

  const importWorkflow = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      flowBuilderStore.importWorkflow(content);
      setWorkflowName(flowBuilderStore.workflow.name);
      setWorkflowDescription(flowBuilderStore.workflow.description || "");
    };
    reader.readAsText(file);
  };

  return (
    <div class="h-full flex flex-col">
      <div class="p-4 border-b border-gray-200 bg-white">
        <h2 class="text-lg font-semibold text-gray-900">Properties</h2>
      </div>

      <div class="flex-1 overflow-y-auto">
        <Show
          when={selectedNode()}
          fallback={
            <div class="p-4 space-y-6">
              {/* Workflow Properties */}
              <div>
                <h3 class="text-md font-medium text-gray-900 mb-3">Workflow Settings</h3>
                <div class="flex flex-col gap-4">
                  <Input
                    label="Name"
                    value={workflowName()}
                    onBlur={updateWorkflow}
                    placeholder="Workflow name"
                    onInput={(e) => setWorkflowName(e.currentTarget.value)}
                  />

                  <TextAreaInput
                    label="Description"
                    onBlur={updateWorkflow}
                    value={workflowDescription()}
                    placeholder="Workflow description"
                    onInput={(e: any) => setWorkflowDescription(e.currentTarget.value)}
                  />

                  {/* Workflow Stats */}
                  <DescriptionList
                    title="Statistics"
                    data={[
                      { left: "Nodes", right: flowBuilderStore.nodes.length },
                      { left: "Edges", right: flowBuilderStore.edges.length },
                      { left: "Created", right: new Date(flowBuilderStore.workflow.createdAt).toLocaleDateString() },
                      { left: "Updated", right: new Date(flowBuilderStore.workflow.updatedAt).toLocaleDateString() },
                    ]}
                  />
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 class="text-md font-semibold text-gray-900 mb-3">Actions</h3>
                <div class="space-y-2">
                  <Button onClick={exportWorkflow} variant="simple" size="small" class="w-full justify-start">
                    <Download size={16} class="mr-2" />
                    Export Workflow
                  </Button>

                  <Input
                    type="file"
                    name="import"
                    accept=".json"
                    class="absolute w-full h-full z-10 opacity-0 cursor-pointer"
                    onChange={importWorkflow}
                    contentBefore={<Upload size={16} class="mr-2" />}
                    contentAfter={
                      <span class="-z-10 text-sm font-semibold absolute left-0 cursor-pointer pl-11">
                        Import workflow
                      </span>
                    }
                    containerClass="flex items-center justify-start z-10 relative px-3.5 py-2 bg-white cursor-pointer text-gray-700 hover:bg-gray-50 select-none outline-none"
                  />

                  <Button
                    size="small"
                    variant="danger"
                    class="w-full justify-start"
                    onClick={() => {
                      if (confirm("Are you sure you want to clear the workflow?")) {
                        flowBuilderStore.updateWorkflow({
                          nodes: [],
                          edges: [],
                          name: "New Workflow",
                          description: "",
                        });
                        setWorkflowName("New Workflow");
                        setWorkflowDescription("");
                      }
                    }}
                  >
                    <Trash2 size={16} class="mr-2" />
                    Clear Workflow
                  </Button>
                </div>
              </div>
            </div>
          }
        >
          {(node) => (
            <div class="p-4 space-y-6">
              {/* Node Properties */}
              <div>
                <h3 class="text-md font-medium text-gray-900 mb-3">{toSentenceCase(node().type)} Node</h3>

                <div class="space-y-4">
                  <Input
                    value={node().label}
                    label="Label"
                    placeholder="Node label"
                    onInput={(e) => updateNodeProperty("label", e.currentTarget.value)}
                  />

                  <Show when={node().type === "start" || node().type === "end"}>
                    <TextAreaInput
                      label="Description"
                      placeholder="Node description"
                      value={(node().data as any)?.description || ""}
                      onInput={(e: any) => updateNodeProperty("data.description", e.currentTarget.value)}
                    />
                  </Show>

                  <Show when={node().type === "conditional"}>
                    <TextAreaInput
                      label="Condition"
                      placeholder="Enter condition logic"
                      value={(node().data as any)?.condition || ""}
                      onInput={(e: any) => updateNodeProperty("data.condition", e.currentTarget.value)}
                    />

                    <div class="grid grid-cols-2 gap-2">
                      <Input
                        label="True Label"
                        placeholder="True label"
                        value={(node().data as any)?.trueLabel || "Yes"}
                        onInput={(e) => updateNodeProperty("data.trueLabel", e.currentTarget.value)}
                      />

                      <Input
                        label="False Label"
                        placeholder="False label"
                        value={(node().data as any)?.falseLabel || "No"}
                        onInput={(e) => updateNodeProperty("data.falseLabel", e.currentTarget.value)}
                      />
                    </div>
                  </Show>
                </div>
              </div>

              {/* Node Position */}
              <div>
                <h3 class="text-md font-medium text-gray-900 mb-3">Position</h3>
                <div class="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    label="X"
                    value={Math.round(node().position.x)}
                    onInput={(e) =>
                      updateNodeProperty("position", { ...node().position, x: parseInt(e.currentTarget.value) || 0 })
                    }
                  />

                  <Input
                    type="number"
                    label="Y"
                    value={Math.round(node().position.y)}
                    onInput={(e) =>
                      updateNodeProperty("position", { ...node().position, y: parseInt(e.currentTarget.value) || 0 })
                    }
                  />
                </div>
              </div>

              {/* Actions */}
              <div>
                <h3 class="text-md font-medium text-gray-900 mb-3">Actions</h3>
                <Button
                  size="small"
                  variant="danger"
                  class="w-full justify-start"
                  onClick={() => flowBuilderStore.deleteNode(node().id)}
                >
                  <Trash2 size={16} class="mr-2" />
                  Delete Node
                </Button>
              </div>
            </div>
          )}
        </Show>
      </div>
    </div>
  );
}
