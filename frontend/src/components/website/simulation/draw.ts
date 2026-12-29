import type { Agent, Simulation } from "./engine";

/** Start x, y, then two bend points, then end x, y. */
type Curve = [number, number, number, number, number, number, number, number];
type Ctx = CanvasRenderingContext2D;

const ORANGE = "#FF8A35";
const NAVY = "#0B1530";
const V_SHAPE = "M120 256H226Q242 256 250 270L302 354Q308 364 303 374L285 415L373 264Q383 247 402 247H473L326 487Q297 524 268 487Z";
const SWOOSH = "M137 362C100 392 72 425 82 444C95 470 165 452 230 415C320 368 420 300 487 257C400 292 300 330 225 378C165 412 118 432 108 414C103 400 120 380 137 362Z";

/** The point at t (0 to 1) along a curve. */
function pointOn(p: Curve, t: number): [number, number] {
  const u = 1 - t;
  const mix = (a: number, b: number, c: number, d: number) =>
    u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  return [mix(p[0], p[2], p[4], p[6]), mix(p[1], p[3], p[5], p[7])];
}

function line(g: Ctx, p: Curve, color: string, width: number) {
  g.beginPath();
  g.moveTo(p[0], p[1]);
  g.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
  g.strokeStyle = color;
  g.lineWidth = width;
  g.stroke();
}

function dot(g: Ctx, x: number, y: number, r: number, color: string) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
}

function drawHub(g: Ctx, x: number, y: number, r: number, time: number) {
  dot(g, x, y, r + 9 + Math.sin(time * 2) * 2, "#ffffff26");
  dot(g, x, y, r, "#fff");
  const scale = (r * 1.34) / 505;
  const swoosh = new Path2D(SWOOSH);
  g.save();
  g.translate(x - r * 0.68, y - r * 0.5);
  g.scale(scale, scale);
  g.translate(-70, -215);
  g.fillStyle = "#0F3FA8";
  g.fill(new Path2D(V_SHAPE));
  g.strokeStyle = "#fff";
  g.lineWidth = 16;
  g.stroke(swoosh);
  g.fillStyle = "#FF6A14";
  g.fill(swoosh);
  g.restore();
}

/** A headset in a circle. Orange with a progress ring while talking. */
function drawAgent(g: Ctx, agent: Agent, x: number, y: number, r: number, time: number) {
  const call = agent.call?.state === "talk" ? agent.call : null;
  dot(g, x, y, r, call ? ORANGE : "#fff");
  const q = r * 0.42;
  g.strokeStyle = NAVY;
  g.fillStyle = NAVY;
  g.lineWidth = 2.2;
  g.beginPath();
  g.arc(x, y, q, Math.PI, 0);
  g.stroke();
  g.fillRect(x - q - 2.5, y - 1, 5, q * 0.9);
  g.fillRect(x + q - 2.5, y - 1, 5, q * 0.9);
  g.beginPath();
  g.moveTo(x + q, y + q * 0.8);
  g.quadraticCurveTo(x + q, y + q * 1.3, x + 1, y + q * 1.3);
  g.stroke();
  if (call) {
    const part = (time - call.start) / (call.end - call.start);
    g.beginPath();
    g.arc(x, y, r + 5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * part);
    g.strokeStyle = "#fff";
    g.lineWidth = 3;
    g.stroke();
  }
}

/** Draws one picture of the simulation: numbers left, VIRELTO in the middle, agents right. */
export function drawSimulation(g: Ctx, sim: Simulation, w: number, h: number, font: string) {
  if (!w) return;
  g.clearRect(0, 0, w, h);
  const small = w < 460;
  const pill = small ? 92 : 116;
  const hubX = w * 0.56;
  const hubY = h / 2;
  const hubR = small ? 38 : 54;
  const agentX = w - (small ? 26 : 36);
  const agentR = small ? 20 : 25;
  const rowH = h / sim.rows.length;
  const time = sim.time;

  const rowCurve = (i: number): Curve => {
    const y = rowH * (i + 0.5);
    return [pill, y, pill + (hubX - pill) * 0.55, y, hubX - (hubX - pill) * 0.5, hubY, hubX - hubR * 0.7, hubY];
  };
  const agentY = (j: number) => (h / sim.agents.length) * (j + 0.5);
  const agentCurve = (j: number): Curve => {
    const y = agentY(j);
    return [hubX + hubR * 0.7, hubY, hubX + (agentX - hubX) * 0.55, hubY, hubX + (agentX - hubX) * 0.4, y, agentX - agentR, y];
  };

  sim.rows.forEach((_, i) => line(g, rowCurve(i), "#ffffff2e", 2));
  sim.agents.forEach((_, j) => line(g, agentCurve(j), "#ffffff2e", 2));

  for (const call of sim.calls) {
    const i = sim.rows.indexOf(call.row);
    const path = rowCurve(i);
    const part = Math.min(1, (time - call.start) / (call.end - call.start));
    if (call.state === "dial") {
      for (let n = 0; n < 5; n++) {
        const t = 1 - part + n * 0.035;
        if (t <= 1) dot(g, ...pointOn(path, t), 5 - n * 0.8, "#fff");
      }
    } else if (call.state === "ring") {
      const wave = (time * 1.6) % 1;
      g.beginPath();
      g.arc(pill, path[1], 5 + wave * 14, 0, Math.PI * 2);
      g.strokeStyle = `rgba(255,255,255,${1 - wave})`;
      g.lineWidth = 2;
      g.stroke();
    } else if (call.state === "bot") {
      line(g, path, "#fff", 3);
    } else if (call.state === "wait") {
      line(g, path, "#FFC08F", 3);
      if (Math.floor(time * 5) % 2) dot(g, hubX - hubR * 0.7, hubY, 6, ORANGE);
    } else if (call.agent) {
      const toAgent = agentCurve(sim.agents.indexOf(call.agent));
      line(g, path, ORANGE, 5);
      if (call.state === "talk") {
        line(g, toAgent, ORANGE, 5);
        const t = (time * 0.55 + i * 0.13) % 1;
        dot(g, ...pointOn(t < 0.5 ? path : toAgent, (t * 2) % 1), 3.4, "#fff");
      } else dot(g, ...pointOn(toAgent, part), 7, ORANGE);
    }
  }

  g.textBaseline = "middle";
  g.textAlign = "center";
  g.font = `600 ${small ? 12.5 : 14}px ${font}`;
  sim.rows.forEach((row, i) => {
    const y = rowH * (i + 0.5);
    const height = Math.min(32, rowH - 8);
    const state = row.call?.state;
    const live = state === "join" || state === "talk" || state === "wait" || state === "bot";
    const note = !row.call && row.noteUntil > time;
    g.beginPath();
    g.roundRect(0, y - height / 2, pill, height, 9);
    g.fillStyle = live ? "#fff" : note ? "#24407F" : state ? "#2F6BFF" : "#1B3370";
    g.fill();
    g.fillStyle = live ? NAVY : "#fff";
    g.fillText(note ? row.note : row.number, pill / 2, y + 0.5, pill - 8);
  });

  drawHub(g, hubX, hubY, hubR, time);
  sim.agents.forEach((agent, j) => drawAgent(g, agent, agentX, agentY(j), agentR, time));
}
