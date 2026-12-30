import { Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Fields";
import type { RequestFilter } from "@/lib/validation/request-filter";
import { REQUEST_STATUSES } from "@/types/admin";

const DATE = "min-w-0 max-[640px]:px-2.5";

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-1 text-[15px] font-semibold">
      {label}
      {children}
    </label>
  );
}

/** The search form above a request list. It puts the choices in the page address, and the server sends the list. */
export function RequestFilters({ path, filter }: { path: string; filter: RequestFilter }) {
  const { q, status, from, to, show } = filter;
  const filtered = q || status || from || to || show !== "active";
  return (
    // The key fills the fields again when the address changes, for example after "Clear".
    <Form key={JSON.stringify(filter)} action={path} role="search" className="mb-4 flex flex-wrap items-end gap-3 max-[640px]:grid max-[640px]:grid-cols-2">
      <div className="w-full max-w-[300px] max-[640px]:col-span-full max-[640px]:max-w-none">
        <Labelled label="Search"><Input type="search" name="q" defaultValue={q} maxLength={100} placeholder="Name, email, phone, words" /></Labelled>
      </div>
      <Labelled label="Status">
        <Select name="status" defaultValue={status}>
          <option value="">All</option>
          {REQUEST_STATUSES.map((item) => <option key={item}>{item}</option>)}
        </Select>
      </Labelled>
      <Labelled label="Show">
        <Select name="show" defaultValue={show}>
          <option value="active">Current</option>
          <option value="archived">Archive</option>
        </Select>
      </Labelled>
      {/* The two dates stay next to each other. */}
      <div className="flex gap-3 max-[640px]:contents">
        <Labelled label="From"><Input type="date" name="from" defaultValue={from} className={DATE} /></Labelled>
        <Labelled label="Until"><Input type="date" name="to" defaultValue={to} className={DATE} /></Labelled>
      </div>
      <Button type="submit" variant="blue"><Search aria-hidden="true" /> Search</Button>
      {filtered && (
        <Link href={path} className="flex min-h-[50px] items-center px-2 font-semibold text-deep underline underline-offset-4">Clear</Link>
      )}
    </Form>
  );
}
