"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IconTile } from "@/components/ui/IconTile";
import type { AdminRecord, SectionConfig } from "@/types/admin";
import { ActionButton } from "./ActionButton";
import { DataTable, type Column } from "./DataTable";

export const textOf = (record: AdminRecord, field: string) => {
  const value = record.values[field];
  return Array.isArray(value) ? value.join(", ") : (value ?? "");
};

interface SectionTableProps {
  config: SectionConfig;
  rows: AdminRecord[];
  busy: boolean;
  onEdit: (row: AdminRecord) => void;
  onDelete: (row: AdminRecord) => void;
  /** Left out on the sample screens. */
  onPublish?: (row: AdminRecord, publish: boolean) => void;
  onMove?: (row: AdminRecord, step: -1 | 1) => void;
}

/** The table of products, features, articles and so on, with a button for each action. */
export function SectionTable({ config, rows, busy, onEdit, onDelete, onPublish, onMove }: SectionTableProps) {
  const { nameField, detailField } = config;
  const hasIcon = config.fields.some((field) => field.type === "icon");
  const hasOrder = config.fields.some((field) => field.name === "order");
  const nameOf = (row: AdminRecord) => textOf(row, nameField);
  const isPublished = (row: AdminRecord) => textOf(row, "publish") === "Published";

  const order: Column<AdminRecord> = {
    key: "order",
    header: "Order",
    hideOnPhone: true,
    value: (row) => textOf(row, "order"),
    cell: (row) => (
      <span className="flex items-center">
        <span className="min-w-6">{textOf(row, "order")}</span>
        {onMove && (
          <>
            <ActionButton className="min-w-11" aria-label={`Move ${nameOf(row)} up`} disabled={busy || row === rows[0]} onClick={() => onMove(row, -1)}>
              <ArrowUp aria-hidden="true" className="mx-auto size-5" />
            </ActionButton>
            <ActionButton className="min-w-11" aria-label={`Move ${nameOf(row)} down`} disabled={busy || row === rows.at(-1)} onClick={() => onMove(row, 1)}>
              <ArrowDown aria-hidden="true" className="mx-auto size-5" />
            </ActionButton>
          </>
        )}
      </span>
    ),
  };

  return (
    <DataTable
      label={config.title}
      icon={config.icon}
      rows={rows}
      emptyTitle={`No ${config.title.toLowerCase()} yet`}
      searchText={(row) => `${nameOf(row)} ${textOf(row, detailField)}`}
      filter={{ label: "Show", options: ["Published", "Draft"], value: (row) => textOf(row, "publish") }}
      columns={[
        {
          key: "name",
          header: "Name",
          value: nameOf,
          cell: (row) => (
            <span className="flex items-center gap-3 font-semibold">
              {hasIcon && <IconTile icon={textOf(row, "icon")} size="xs" />}
              {nameOf(row)}
            </span>
          ),
        },
        {
          key: "detail",
          header: config.fields.find((field) => field.name === detailField)?.label ?? "Details",
          hideOnPhone: true,
          value: (row) => textOf(row, detailField),
          cell: (row) => <span className="line-clamp-2 text-muted">{textOf(row, detailField)}</span>,
        },
        {
          key: "publish",
          header: "Visibility",
          hideOnPhone: true,
          value: (row) => textOf(row, "publish"),
          cell: (row) => <Badge tone={isPublished(row) ? "green" : "grey"}>{textOf(row, "publish")}</Badge>,
        },
        ...(hasOrder ? [order] : []),
      ]}
      actions={(row) => (
        <>
          {onPublish && (
            <ActionButton
              // On a phone there is no room for it. The edit form has the same choice under "Visibility".
              className="min-w-[98px] max-[760px]:hidden"
              aria-label={`${isPublished(row) ? "Unpublish" : "Publish"} ${nameOf(row)}`}
              disabled={busy}
              onClick={() => onPublish(row, !isPublished(row))}
            >
              {isPublished(row) ? "Unpublish" : "Publish"}
            </ActionButton>
          )}
          <ActionButton aria-label={`Edit ${nameOf(row)}`} disabled={busy} onClick={() => onEdit(row)}>
            Edit
          </ActionButton>
          <ActionButton danger aria-label={`Delete ${nameOf(row)}`} disabled={busy} onClick={() => onDelete(row)}>
            Delete
          </ActionButton>
        </>
      )}
    />
  );
}
