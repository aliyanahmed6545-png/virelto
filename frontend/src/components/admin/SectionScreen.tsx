"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { IconTile } from "@/components/ui/IconTile";
import type { AdminRecord, SectionConfig } from "@/types/admin";
import { ActionButton } from "./ActionButton";
import { ConfirmDialog } from "./ConfirmDialog";
import { DataTable } from "./DataTable";
import { RecordForm } from "./RecordForm";
import { useToast } from "./Toast";

const text = (record: AdminRecord, field: string) => {
  const value = record.values[field];
  return Array.isArray(value) ? value.join(", ") : (value ?? "");
};

/** The list and the form for products, features, articles and so on. */
export function SectionScreen({ config, records }: { config: SectionConfig; records: AdminRecord[] }) {
  const toast = useToast();
  const [rows, setRows] = useState(records);
  const [editing, setEditing] = useState<AdminRecord | "new" | null>(null);
  const [deleting, setDeleting] = useState<AdminRecord | null>(null);
  const [created, setCreated] = useState(0);
  const { singular, nameField, detailField } = config;
  const hasIcon = config.fields.some((field) => field.type === "icon");
  const hasOrder = config.fields.some((field) => field.name === "order");
  const label = singular[0].toUpperCase() + singular.slice(1);

  if (editing) {
    return (
      <RecordForm
        config={config}
        record={editing === "new" ? null : editing}
        takenSlugs={rows.filter((row) => row !== editing).map((row) => text(row, "slug"))}
        nextOrder={rows.length + 1}
        onCancel={() => setEditing(null)}
        onSave={(values) => {
          if (editing === "new") {
            setRows([...rows, { id: `new-${created + 1}`, values }]);
            setCreated(created + 1);
          } else {
            setRows(rows.map((row) => (row === editing ? { ...row, values } : row)));
          }
          setEditing(null);
          toast(`${label} changed on this screen. Not saved to a database yet.`);
        }}
      />
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[clamp(28px,3vw,36px)]">{config.title}</h1>
        <Button variant="blue" onClick={() => setEditing("new")}>
          <Plus aria-hidden="true" /> Add {singular}
        </Button>
      </div>
      <DataTable
        label={config.title}
        icon={config.icon}
        rows={rows}
        emptyTitle={`No ${config.title.toLowerCase()} yet`}
        searchText={(row) => `${text(row, nameField)} ${text(row, detailField)}`}
        filter={{ label: "Show", options: ["Published", "Draft"], value: (row) => text(row, "publish") }}
        columns={[
          {
            key: "name",
            header: "Name",
            value: (row) => text(row, nameField),
            cell: (row) => (
              <span className="flex items-center gap-3 font-semibold">
                {hasIcon && <IconTile icon={text(row, "icon")} size="xs" />}
                {text(row, nameField)}
              </span>
            ),
          },
          {
            key: "detail",
            header: config.fields.find((field) => field.name === detailField)?.label ?? "Details",
            hideOnPhone: true,
            value: (row) => text(row, detailField),
            cell: (row) => <span className="line-clamp-2 text-muted">{text(row, detailField)}</span>,
          },
          {
            key: "publish",
            header: "Visibility",
            hideOnPhone: true,
            value: (row) => text(row, "publish"),
            cell: (row) => <Badge tone={text(row, "publish") === "Published" ? "green" : "grey"}>{text(row, "publish")}</Badge>,
          },
          ...(hasOrder
            ? [{ key: "order", header: "Order", hideOnPhone: true, value: (row: AdminRecord) => text(row, "order"), cell: (row: AdminRecord) => text(row, "order") }]
            : []),
        ]}
        actions={(row) => (
          <>
            <ActionButton aria-label={`Edit ${text(row, nameField)}`} onClick={() => setEditing(row)}>
              Edit
            </ActionButton>
            <ActionButton danger aria-label={`Delete ${text(row, nameField)}`} onClick={() => setDeleting(row)}>
              Delete
            </ActionButton>
          </>
        )}
      />
      {deleting && (
        <ConfirmDialog
          title={`Delete this ${singular}?`}
          text={`"${text(deleting, nameField)}" will be removed from this list. This is sample data, so it comes back when you reload the page.`}
          confirmLabel="Delete"
          onCancel={() => setDeleting(null)}
          onConfirm={() => {
            setRows(rows.filter((row) => row !== deleting));
            setDeleting(null);
            toast(`${label} removed from this screen.`);
          }}
        />
      )}
    </>
  );
}
