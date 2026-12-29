import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div role="status" className="band">
      <span className="sr-only">Loading the page</span>
      <Container className="grid gap-5">
        <Skeleton className="h-14 w-2/3" />
        <Skeleton className="h-6 w-1/2" />
        <div className="mt-6 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      </Container>
    </div>
  );
}
