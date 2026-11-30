import { Bell } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/UI/popover";
import NotificationItem from "@/components/shared/NotificationItem";
import { usePendingViewings } from "@/hooks/usePendingViewings";
import { updateViewingRequest } from "@/api";
import useAuth from "@/context/useAuth";

const NotificationsBell = () => {
  const { requests, loading, error, refresh } = usePendingViewings();
  const { admin } = useAuth();

  const approve = async (id: number, scheduledAt?: string) => {
    if (!admin) throw new Error("Admin not loaded");

    await updateViewingRequest(id, {
      status: "scheduled",
      scheduled_at: scheduledAt,
      admin_id: admin.id,
    });
    await refresh();
  };

  const reject = async (id: number) => {
    await updateViewingRequest(id, { status: "cancelled" });
    await refresh();
  };

  return (
    <Popover>
      <PopoverTrigger
        aria-label="Notifications"
        className="relative flex size-9 items-center cursor-pointer justify-center rounded-md text-[#66747A] hover:bg-[#F1ECE3]"
      >
        <Bell className="size-5" />
        {requests.length > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C8793B] px-1 text-[11px] font-semibold text-white">
            {requests.length > 9 ? "9+" : requests.length}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent align="end" className="w-95 p-0">
        <div className="border-b border-[#E3DDD1] px-4 py-3 font-semibold">
          Viewing requests
        </div>
        <div className="max-h-105 overflow-y-auto">
          {loading && <p className="p-4 text-sm text-[#66747A]">Loading...</p>}
          {error && <p className="p-4 text-sm text-red-600">{error}</p>}
          {!loading && !error && requests.length === 0 && (
            <p className="p-4 text-sm text-[#66747A]">No pending requests.</p>
          )}
          {requests.map((r) => (
            <NotificationItem
              key={r.id}
              request={r}
              onApprove={approve}
              onReject={reject}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationsBell;
