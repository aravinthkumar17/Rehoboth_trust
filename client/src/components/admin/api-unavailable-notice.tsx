import { AlertTriangle } from "lucide-react";

export function ApiUnavailableNotice({ label = "data" }: { label?: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
      <AlertTriangle className="mt-0.5 size-5 shrink-0" />
      <div className="space-y-1 text-sm">
        <p className="font-medium">Couldn&apos;t reach the API server</p>
        <p>
          The backend API isn&apos;t responding right now, so {label}{" "}
          couldn&apos;t be loaded. Make sure the API server is running, then
          refresh this page.
        </p>
      </div>
    </div>
  );
}
