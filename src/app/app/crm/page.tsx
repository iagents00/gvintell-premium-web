import { CrmDashboard } from "@/components/app/CrmDashboard";
import { WorkspaceShell } from "@/components/app/WorkspaceShell";

export default function CrmPage() {
  return (
    <WorkspaceShell eyebrow="GVINTELL CRM" title="CRM Inteligente">
      <CrmDashboard />
    </WorkspaceShell>
  );
}
