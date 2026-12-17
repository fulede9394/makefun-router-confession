// One line: the router finally confesses why it dies at the worst moment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class RouterConfession {
  private readonly grievance: string;
  private readonly cap = 280;

  constructor(grievance: string) {
    this.grievance = grievance.trim();
  }

  audit(): void {
    if (this.grievance.length === 0) {
      throw new Error("the router said nothing");
    }
    if (this.grievance.length > this.cap) {
      throw new Error(`confession runs ${this.grievance.length} characters, cap is ${this.cap}`);
    }
    if (this.grievance.includes("\n")) {
      throw new Error("confession must stay on one line");
    }
    const sentenceEnders = this.grievance.match(/[.!?](?=\s|$)/g) ?? [];
    if (sentenceEnders.length !== 1) {
      throw new Error(`expected one sentence, found ${sentenceEnders.length}`);
    }
  }

  deliver(): string {
    this.audit();
    return this.grievance;
  }
}

const confession = new RouterConfession(
  "I don't die at the climax every night — I clock out at the exact scene you paused three times to explain to someone who wasn't listening.",
);

const line = confession.deliver();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} characters`);
