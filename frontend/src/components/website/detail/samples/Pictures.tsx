import { Play } from "lucide-react";
import { SoundWave } from "@/components/ui/SoundWave";
import { cn } from "@/lib/cn";

const BARS = [42, 58, 66, 80, 96, 74, 62, 70, 48];

/** Made-up bars, one for each hour from 9 am to 5 pm. */
export function CallChart({ caption }: { caption: string }) {
  return (
    <div role="img" aria-label={`Sample chart: ${caption}. Highest at 1 pm.`}>
      <p className="text-[15px]">{caption}</p>
      <div className="flex h-[220px] items-end gap-2 pt-2.5">
        {BARS.map((height, i) => (
          <i
            key={i}
            className={cn("flex-1 origin-bottom animate-grow-up rounded-t-lg", i === 4 ? "bg-orange" : "bg-blue")}
            style={{ height: `${height}%`, animationDelay: `${i * 50}ms` }}
          />
        ))}
      </div>
      <div className="flex justify-between pt-1.5 text-sm text-muted">
        <span>9 am</span>
        <span>1 pm</span>
        <span>5 pm</span>
      </div>
    </div>
  );
}

/** A drawing of a player. It does not play sound. */
export function RecordingPlayer({ title }: { title: string }) {
  return (
    <>
      <p className="px-1.5 py-1 text-[15px]">{title}</p>
      <div aria-hidden="true">
        <div className="flex items-center gap-3.5 px-1.5 py-[18px]">
          <span className="grid size-[46px] shrink-0 place-items-center rounded-full bg-orange text-navy">
            <Play strokeWidth={1.8} />
          </span>
          <SoundWave bars={26} fill className="h-[70px] flex-1 gap-1" />
        </div>
        <div className="flex justify-between px-1.5 text-sm text-muted">
          <span>0:18</span>
          <span>0:42</span>
        </div>
      </div>
    </>
  );
}

/** A drawing of the number pad in the browser phone. */
export function WebPhone() {
  return (
    <div role="img" aria-label="Sample web phone with a number pad and a call button" className="mx-auto grid max-w-[300px] grid-cols-3 gap-2 text-center text-[21px] font-bold">
      <p className="col-span-full py-1 text-2xl">555 0142</p>
      {[..."123456789*0#"].map((key) => (
        <span key={key} className="rounded-control bg-pale p-[11px]">
          {key}
        </span>
      ))}
      <span className="col-span-full rounded-control bg-good p-[13px] text-base text-white">Call</span>
    </div>
  );
}
