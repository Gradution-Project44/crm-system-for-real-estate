import { useState } from "react";
import { Button } from "@/components/UI/button";
import type { INotificationItemProps } from "@/interfaces";

function toInputValue(iso: string) {
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

const NotificationItem = ({
  request,
  onApprove,
  onReject,
}: INotificationItemProps) => {
  const [editing, setEditing] = useState(false);
  const [date, setDate] = useState(toInputValue(request.scheduled_at));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch {
      setError("Something went wrong, try again");
      setBusy(false);
    }
  };

  const handleApprove = () =>
    run(() =>
      onApprove(request.id, editing ? new Date(date).toISOString() : undefined),
    );

  return (
    <div className="space-y-2 border-b border-[#E3DDD1] p-4 last:border-0">
      <div>
        <p className="font-semibold text-[#18292A]">
          {request.property?.title ?? "Property"}
        </p>
        <p className="text-sm text-[#66747A]">
          {request.client?.full_name} - {request.client?.phone}
        </p>
      </div>

      {editing ? (
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-md border border-[#E3DDD1] px-3 py-2 text-sm"
        />
      ) : (
        <p className="text-sm">
          Preferred time: <b>{formatDate(request.scheduled_at)}</b>
        </p>
      )}

      {request.notes && (
        <p className="text-sm text-[#66747A]">Note: {request.notes}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <Button
          size="sm"
          variant="brand"
          disabled={busy}
          onClick={handleApprove}
        >
          Approve
        </Button>
        <Button
          size="sm"
          variant="brand-outline"
          disabled={busy}
          onClick={() => setEditing(!editing)}
        >
          {editing ? "Cancel edit" : "Edit"}
        </Button>
        <Button
          size="sm"
          variant="destructive"
          disabled={busy}
          onClick={() => run(() => onReject(request.id))}
        >
          Reject
        </Button>
      </div>
    </div>
  );
};

export default NotificationItem;
