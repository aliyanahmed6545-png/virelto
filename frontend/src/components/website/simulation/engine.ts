/**
 * The rules of the simulation. Nothing here draws anything: it only moves
 * calls from one state to the next. All numbers are made up.
 */
export type DialerMode = "progressive" | "power" | "predictive" | "ai";

export const MODES: { id: DialerMode; label: string; text: string }[] = [
  { id: "progressive", label: "Progressive", text: "One number for each free agent. Somebody is always there when the customer answers." },
  { id: "power", label: "Power", text: "Two lines for each free agent. Faster, and the pace stays the same all day." },
  { id: "predictive", label: "Predictive", text: "Starts dialing before agents finish. They wait less, but now and then a customer waits instead." },
  { id: "ai", label: "AI", text: "A voice assistant answers first, then passes on only the people who want to talk." },
];

export type CallState = "dial" | "ring" | "bot" | "wait" | "join" | "talk" | "done";

export interface Row {
  number: string;
  call: Call | null;
  note: string;
  noteUntil: number;
}

export interface Agent {
  call: Call | null;
  rest: number;
}

export interface Call {
  row: Row;
  agent: Agent | null;
  state: CallState;
  start: number;
  end: number;
}

export interface Stats {
  dialed: number;
  talks: number;
  busy: number;
}

const between = (a: number, b: number) => a + Math.random() * (b - a);
const newNumber = () => `555 01${Math.floor(between(10, 99))}`;

export class Simulation {
  time = 0;
  calls: Call[] = [];
  rows: Row[];
  agents: Agent[];
  private gap = 0;
  private dialed = 0;
  private talks = 0;
  private busyTime = 0;
  private totalTime = 0;

  constructor(
    readonly mode: DialerMode,
    agentCount: number,
    rowCount: number,
  ) {
    this.rows = Array.from({ length: rowCount }, () => ({
      number: newNumber(), call: null, note: "", noteUntil: 0,
    }));
    this.agents = Array.from({ length: agentCount }, () => ({ call: null, rest: 0 }));
  }

  get stats(): Stats {
    return {
      dialed: this.dialed,
      talks: this.talks,
      busy: Math.round((100 * this.busyTime) / Math.max(this.totalTime, 0.01)),
    };
  }

  /** Move the clock forward by dt seconds. */
  step(dt: number) {
    this.time += dt;
    this.gap -= dt;
    this.startCall();
    for (const call of this.calls) this.advance(call);
    this.calls = this.calls.filter((call) => call.state !== "done");
    for (const agent of this.agents) {
      agent.rest -= dt;
      this.totalTime += dt;
      if (agent.call) this.busyTime += dt;
    }
  }

  /** How many calls this kind of dialer wants to have ringing right now. */
  private wanted(): number {
    const free = this.agents.filter((a) => !a.call && a.rest <= 0).length;
    if (this.mode === "progressive") return free;
    if (this.mode === "power") return free * 2;
    if (this.mode === "ai") return this.rows.length * 0.7;
    const soon = this.agents.filter(
      (a) => a.call?.state === "talk" && a.call.end - this.time < 2,
    ).length;
    const waiting = this.calls.filter((c) => c.state === "wait").length;
    return (free + soon) * 2.4 - waiting;
  }

  private startCall() {
    const ringing = this.calls.filter((c) => c.state === "dial" || c.state === "ring").length;
    if (this.gap > 0 || ringing >= this.wanted()) return;
    const open = this.rows.filter((r) => !r.call && r.noteUntil <= this.time);
    if (!open.length) return;
    const row = open[Math.floor(between(0, open.length))];
    const call: Call = { row, agent: null, state: "dial", start: this.time, end: this.time + 0.55 };
    row.number = newNumber();
    row.note = "";
    row.call = call;
    this.calls.push(call);
    this.dialed++;
    this.gap = 0.13;
  }

  private go(call: Call, state: CallState, seconds: number) {
    call.state = state;
    call.start = this.time;
    call.end = this.time + seconds;
  }

  private finish(call: Call, note: string) {
    call.row.note = note;
    call.row.noteUntil = this.time + 1.1;
    call.row.call = null;
    call.state = "done";
  }

  private advance(call: Call) {
    const over = this.time > call.end;
    switch (call.state) {
      case "dial":
        if (over) this.go(call, "ring", between(0.7, 2));
        break;
      case "ring":
        if (over) this.answer(call);
        break;
      case "bot":
        if (!over) break;
        if (Math.random() < 0.5) this.go(call, "wait", 4);
        else this.finish(call, "Not interested");
        break;
      case "wait": {
        const agent = this.agents.find((a) => !a.call && a.rest <= 0);
        if (agent) {
          agent.call = call;
          call.agent = agent;
          this.go(call, "join", 0.5);
        } else if (over) this.finish(call, "Hung up");
        break;
      }
      case "join":
        if (!over) break;
        this.go(call, "talk", between(3.5, 7));
        this.talks++;
        break;
      case "talk":
        if (!over) break;
        if (call.agent) {
          call.agent.call = null;
          call.agent.rest = 0.5;
        }
        this.finish(call, "Call done");
        break;
    }
  }

  private answer(call: Call) {
    const chance = Math.random();
    if (chance < 0.42) {
      if (this.mode === "ai") this.go(call, "bot", between(1.2, 2.2));
      else this.go(call, "wait", 2.6);
    } else {
      this.finish(call, chance < 0.7 ? "No answer" : chance < 0.88 ? "Voicemail" : "Busy");
    }
  }
}
