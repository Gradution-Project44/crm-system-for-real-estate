import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "../UI/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../UI/dialog";
import SearchableSelect from "./SearchableSelect";
import { DeleteAdmin, getClientsByAdminId, transferAdminClients } from "@/api";
import type { IAdmin, IAdminClient } from "@/interfaces";

const selectClass =
  "w-full rounded-[10px] border border-[#E4DED3] bg-white px-3.5 py-2 " +
  "text-sm text-[#15302D] outline-none cursor-pointer transition-all duration-200 " +
  "hover:border-[#cfc7b8]";

interface DelegateAdminDialogProps {
  admin: IAdmin | null;
  admins: IAdmin[];
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
}

const DelegateAdminDialog = ({
  admin,
  admins,
  onOpenChange,
  onDeleted,
}: DelegateAdminDialogProps) => {
  const [clients, setClients] = useState<IAdminClient[]>([]);
  const [assignments, setAssignments] = useState<Record<number, string>>({});
  const [bulkTarget, setBulkTarget] = useState("");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState<"idle" | "transferring" | "deleting">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  const recipients = useMemo(
    () =>
      admins
        .filter((a) => a.id !== admin?.id)
        .map((a) => ({ value: String(a.id), label: a.full_name })),
    [admins, admin],
  );

  const loadClients = useCallback(async (adminId: number) => {
    setLoading(true);
    setLoaded(false);
    setError(null);
    try {
      setClients(await getClientsByAdminId(adminId));
      setLoaded(true);
    } catch (err) {
      console.error(err);
      setError("Failed to load this admin's clients");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!admin) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAssignments({});
    setBulkTarget("");
    loadClients(admin.id);
  }, [admin, loadClients]);

  const unassigned = clients.filter((c) => !assignments[c.id]).length;
  const canConfirm = loaded && !loading && !submitting && unassigned === 0;
  const confirmLabel =
    step === "transferring"
      ? "Reassigning..."
      : step === "deleting"
        ? "Deleting..."
        : clients.length > 0
          ? "Reassign & Delete"
          : "Delete";

  const setRecipient = (clientId: number, value: string) =>
    setAssignments((prev) => ({ ...prev, [clientId]: value }));

  const applyToAll = (value: string) => {
    setBulkTarget(value);
    setAssignments(Object.fromEntries(clients.map((c) => [c.id, value])));
  };

  const handleConfirm = async () => {
    if (!admin) return;
    setSubmitting(true);
    setError(null);
    let transferred = false;

    try {
      if (clients.length > 0) {
        setStep("transferring");
        await transferAdminClients(
          admin.id,
          clients.map((c) => ({
            client_id: c.id,
            new_admin_id: Number(assignments[c.id]),
          })),
        );
        transferred = true;
      }

      setStep("deleting");
      await DeleteAdmin(admin.id);
      onDeleted();
      onOpenChange(false);
    } catch (err) {
      console.error(err);
      if (transferred) {
        await loadClients(admin.id);
        setError(
          "Clients were transferred, but deleting the admin failed. Press Delete again to retry.",
        );
      } else {
        setError("Could not complete the transfer. Nothing was changed.");
      }
    } finally {
      setSubmitting(false);
      setStep("idle");
    }
  };

  return (
    <Dialog
      open={admin !== null}
      onOpenChange={(open) => {
        if (!submitting) onOpenChange(open);
      }}
    >
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            <span className="font-semibold text-2xl text-red-600">
              Delete Admin
            </span>
          </DialogTitle>
        </DialogHeader>

        <p className="text-sm text-[#15302D]">
          You are about to delete "{admin?.full_name}". This action cannot be
          undone.
        </p>

        {loading && (
          <p className="text-sm text-[#52625F]">Loading clients...</p>
        )}

        {loaded && clients.length === 0 && (
          <p className="text-sm text-[#52625F]">
            This admin has no clients to transfer.
          </p>
        )}

        {loaded && clients.length > 0 && (
          <div className="grid gap-3">
            <p className="text-sm text-[#15302D]">
              Choose who takes over each client. Their open deals and scheduled
              viewings move with them.
            </p>

            <div className="grid gap-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#8A8578]">
                Assign all clients to
              </span>
              <SearchableSelect
                id="bulk-recipient"
                value={bulkTarget}
                options={recipients}
                placeholder="Select admin"
                className={selectClass}
                onChange={applyToAll}
              />
            </div>

            <ul className="max-h-72 divide-y divide-[#E4DED3] overflow-y-auto rounded-xl border border-[#E4DED3]">
              {clients.map((client) => (
                <li
                  key={client.id}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-3 sm:grid-cols-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#15302D]">
                      {client.full_name}
                    </p>
                    <p className="truncate text-xs text-[#52625F]">
                      {client.phone ?? ""}
                    </p>
                  </div>
                  <SearchableSelect
                    id={`recipient-${client.id}`}
                    value={assignments[client.id] ?? ""}
                    options={recipients}
                    placeholder="Select admin"
                    className={selectClass}
                    onChange={(value) => setRecipient(client.id, value)}
                  />
                </li>
              ))}
            </ul>

            {unassigned > 0 && (
              <p className="text-sm text-[#C8793B]">
                {unassigned} client(s) still need a new admin.
              </p>
            )}
          </div>
        )}

        <p className="text-xs text-[#52625F]">
          Properties, finished deals and viewings, and interactions will be left
          unassigned.
        </p>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <DialogFooter className="border-t-[#cfc7b8]">
          <Button
            variant="brand-outline"
            size="md"
            disabled={submitting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="bg-gray-100 text-red-600 hover:bg-gray-200 cursor-pointer disabled:pointer-events-auto disabled:cursor-not-allowed disabled:hover:bg-gray-100"
            size="md"
            onClick={handleConfirm}
            disabled={!canConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DelegateAdminDialog;
