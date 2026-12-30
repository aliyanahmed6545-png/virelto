"use client";

import { Archive, ArchiveRestore, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Select, Textarea } from "@/components/ui/Fields";
import { changeRequestAction, deleteRequestAction } from "@/lib/actions/requests";
import { REQUEST_NAMES, REQUEST_STATUSES, type AdminRequest, type RequestChange, type RequestStatus } from "@/types/admin";
import { ConfirmDialog } from "./ConfirmDialog";
import { useToast } from "./Toast";
import { useChange } from "./use-change";

/** Status, private notes, archive and delete for one request. */
export function RequestControls({ request }: { request: AdminRequest }) {
  const { kind, id, name, archived } = request;
  const { path, one } = REQUEST_NAMES[kind];
  const router = useRouter();
  const toast = useToast();
  const [notes, setNotes] = useState(request.notes);
  // Shows the chosen status while it is being saved. A refused change shows the old one again.
  const [choosing, setChoosing] = useState<RequestStatus | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [busy, change] = useChange();

  const save = (values: RequestChange, done: string) =>
    change(() => changeRequestAction(kind, id, values), (result) => {
      setChoosing(null);
      toast(result.ok ? done : result.message, result.ok ? "good" : "bad");
    });

  return (
    <div className="grid gap-6">
      <Field id="request-status" label="Status" className="max-w-[260px]">
        <Select
          id="request-status"
          value={choosing ?? request.status}
          disabled={busy}
          onChange={(event) => {
            const status = event.target.value as RequestStatus;
            setChoosing(status);
            void save({ status }, `Status is now ${status}.`);
          }}
        >
          {REQUEST_STATUSES.map((status) => <option key={status}>{status}</option>)}
        </Select>
      </Field>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void save({ notes }, "Notes saved.");
        }}
      >
        <Field id="request-notes" label="Private notes" hint="Only visible here, never to the visitor.">
          <Textarea id="request-notes" rows={4} maxLength={5000} value={notes} onChange={(event) => setNotes(event.target.value)} />
        </Field>
        <Button type="submit" variant="blue" className="mt-2" disabled={busy || notes.trim() === request.notes}>Save notes</Button>
      </form>

      <div className="flex flex-wrap gap-3 border-t border-line pt-6">
        <Button variant="outline" disabled={busy} onClick={() => save({ archived: !archived }, archived ? "Back in the current list." : "Moved to the archive.")}>
          {archived ? <ArchiveRestore aria-hidden="true" /> : <Archive aria-hidden="true" />}
          {archived ? "Take out of the archive" : "Move to the archive"}
        </Button>
        <Button variant="outline" className="text-bad" disabled={busy} onClick={() => setDeleting(true)}>
          <Trash2 aria-hidden="true" /> Delete
        </Button>
      </div>

      {deleting && (
        <ConfirmDialog
          title={`Delete this ${one}?`}
          text={`The message and all details from ${name} will be deleted. You cannot undo this. To keep it out of the way, move it to the archive.`}
          confirmLabel={busy ? "Deleting..." : "Delete"}
          busy={busy}
          onCancel={() => setDeleting(false)}
          onConfirm={() =>
            change(() => deleteRequestAction(kind, id), (result) => {
              setDeleting(false);
              toast(result.ok ? "Request deleted." : result.message, result.ok ? "good" : "bad");
              if (!result.ok) return;
              router.replace(`/admin/${path}`);
              router.refresh();
            })
          }
        />
      )}
    </div>
  );
}
