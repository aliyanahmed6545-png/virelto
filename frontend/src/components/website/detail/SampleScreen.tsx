import { IconTile } from "@/components/ui/IconTile";
import type { Sample } from "@/types/content";
import { Bubbles } from "../Bubbles";
import { AgentBoard, NumberList, RecordCard } from "./samples/Rows";
import { CallChart, RecordingPlayer, WebPhone } from "./samples/Pictures";

function Screen({ sample }: { sample: Sample }) {
  switch (sample.type) {
    case "board":
      return <AgentBoard />;
    case "list":
      return <NumberList rows={sample.rows} />;
    case "record":
      return <RecordCard title={sample.title} rows={sample.rows} />;
    case "chart":
      return <CallChart caption={sample.caption} />;
    case "recording":
      return <RecordingPlayer title={sample.title} />;
    case "phone":
      return <WebPhone />;
    case "conversation":
      return <Bubbles messages={sample.messages} className="min-h-[220px]" />;
  }
}

/** The white card on a detail page. Always labelled as a sample. */
export function SampleScreen({ icon, name, sample }: { icon: string; name: string; sample: Sample }) {
  return (
    <div className="animate-bubble rounded-3xl bg-white p-[18px] text-ink shadow-panel [animation-delay:.1s]">
      <div className="mb-3 flex items-center gap-3 border-b-2 border-line pb-3.5 font-bold">
        <IconTile icon={icon} size="xs" />
        {name}
        <small className="ml-auto shrink-0 text-[13.5px] font-medium text-muted">Sample screen</small>
      </div>
      <Screen sample={sample} />
    </div>
  );
}
