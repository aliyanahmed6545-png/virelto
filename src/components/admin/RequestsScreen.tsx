"use client";

import { useState } from "react";
import { formatDate } from "@/lib/format-date";
import { REQUEST_STATUSES, type AdminRequest } from "@/types/admin";
import { ActionButton } from "./ActionButton";
import { ConfirmDialog } from "./ConfirmDialog";
import { DataTable } from "./DataTable";
import { RequestView } from "./RequestView";
import { StatusBadge } from "./StatusBadge";
import { useToast } from "./Toast";

/** The list of inquiries or demo requests, and the full view of one. */
export function RequestsScreen({ title, icon, requests }: { title: string; icon: string; requests: AdminRequest[] }) {
  const toast = useToast();
  const [rows, setRows] = useState(requests);
  const [openId, setOpenId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<AdminRequest | null>(null);
  const open = rows.find((row) => row.id === openId);

  return (
    <>
      {open ? (
        <RequestView
          request={open}
          backLabel={title.toLowerCase()}
          onBack={() => setOpenId(null)}
          onDelete={() => setDeleting(open)}
          onStatus={(status) => {
            setRows(rows.map((row) => (row.id === open.id ? { ...row, status } : row)));
            toast(`Status set to ${status} on this screen. Not saved to a database yet.`);
          }}
        />
      ) : (
        <>
          <h1 className="mb-6 text-[clamp(28px,3vw,36px)]">{title}</h1>
          <DataTable
            label={title}
            icon={icon}
            rows={rows}
            emptyTitle={`No ${title.toLowerCase()} yet`}
            searchText={(row) => `${row.name} ${row.company} ${row.email} ${row.topic}`}
            filter={{ label: "Status", options: REQUEST_STATUSES, value: (row) => row.status }}
            columns={[
              {
                key: "name",
                header: "From",
                value: (row) => row.name,
                cell: (row) => (
                  <>
                    <span className="block font-semibold">{row.name}</span>
                    <span className="text-sm text-muted">{row.company}</span>
                  </>
                ),
              },
              { key: "topic", header: "About", hideOnPhone: true, value: (row) => row.topic, cell: (row) => row.topic },
              { key: "date", header: "Date", hideOnPhone: true, value: (row) => row.date, cell: (row) => <span className="whitespace-nowrap">{formatDate(row.date)}</span> },
              { key: "status", header: "Status", value: (row) => row.status, cell: (row) => <StatusBadge status={row.status} /> },
            ]}
            actions={(row) => (
              <ActionButton aria-label={`Open the request from ${row.name}`} onClick={() => setOpenId(row.id)}>
                Open
              </ActionButton>
            )}
          />
        </>
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete this request?"
          text={`The request from ${deleting.name} will be removed from this list. This is sample data, so it comes back when you reload the page.`}
          confirmLabel="Delete"
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setRows(rows.filter((row) => row !== deleting));
            setDeleting(null);
            setOpenId(null);
            toast("Request removed from this screen.");
          }}
        />
      )}
    </>
  );
}
