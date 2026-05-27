import { CommandDashboard } from "@/components/app/CommandDashboard";
import { WorkspaceShell } from "@/components/app/WorkspaceShell";

export default function CommandPage() {
  return (
    <WorkspaceShell eyebrow="Comando Directivo" title="Centro de Inteligencia">
      <CommandDashboard />
    </WorkspaceShell>
  );
}
