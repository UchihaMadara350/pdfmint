/**
 * PDFMint pure-logic tests — page ordering, page-number math, image export math.
 * Run: npm test (esbuild bundle -> node).
 */
import { moveItem, planPages } from "../lib/page-order";
import {
  formatPageNumber,
  estimateTextWidth,
  stampPosition,
  stampRangePreview,
} from "../lib/page-numbering";
import {
  EXPORT_SCALES,
  exportDimensions,
  pageImageName,
} from "../lib/image-export";

let passed = 0;
let failed = 0;

function ok(name: string, cond: boolean, detail?: string) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

console.log("page-order");
{
  ok("move forward", JSON.stringify(moveItem([0, 1, 2, 3], 0, 2)) === "[1,2,0,3]");
  ok("move backward", JSON.stringify(moveItem([0, 1, 2, 3], 3, 1)) === "[0,3,1,2]");
  ok("same index is no-op", JSON.stringify(moveItem([0, 1], 1, 1)) === "[0,1]");
  ok("out-of-range from is no-op", JSON.stringify(moveItem([0, 1], 5, 0)) === "[0,1]");
  ok("out-of-range to is no-op", JSON.stringify(moveItem([0, 1], 0, 5)) === "[0,1]");
  ok("does not mutate input", (() => { const a = [0, 1, 2]; moveItem(a, 0, 2); return JSON.stringify(a) === "[0,1,2]"; })());

  const plan = planPages(4, [2, 0, 3, 1], new Set([3]));
  ok("plan drops deleted, keeps order", JSON.stringify(plan.outputIndices) === "[2,0,1]", JSON.stringify(plan.outputIndices));
  ok("plan counts", plan.deletedCount === 1 && plan.keptCount === 3);
  ok("plan accepts array for deleted", JSON.stringify(planPages(3, [0, 1, 2], [1]).outputIndices) === "[0,2]");
  ok("plan drops out-of-range indices", JSON.stringify(planPages(3, [0, 9, -1, 2.5, 2], []).outputIndices) === "[0,2]");
  ok("plan with everything deleted", planPages(2, [0, 1], [0, 1]).keptCount === 0);
  ok("reordered full keep", JSON.stringify(planPages(3, [2, 1, 0], []).outputIndices) === "[2,1,0]");
}

console.log("page-numbering");
{
  ok("plain format", formatPageNumber(5, 12, "plain") === "5");
  ok("page-n format", formatPageNumber(5, 12, "page-n") === "Page 5");
  ok("n-of-total format", formatPageNumber(5, 12, "n-of-total") === "5 / 12");

  ok("width grows with size and length", estimateTextWidth("Page 10", 24) > estimateTextWidth("Page 10", 12));
  ok("width estimate positive", estimateTextWidth("1", 10) > 0);

  const W = 595, H = 842, M = 36, FS = 12, TW = 40;
  const bc = stampPosition("bottom-center", W, H, M, FS, TW);
  ok("bottom-center x centered", Math.abs(bc.x - (W / 2 - TW / 2)) < 1e-9);
  ok("bottom-center y at margin", bc.y === M);
  const br = stampPosition("bottom-right", W, H, M, FS, TW);
  ok("bottom-right x at edge", Math.abs(br.x - (W - M - TW)) < 1e-9);
  ok("bottom-right y at margin", br.y === M);
  const bl = stampPosition("bottom-left", W, H, M, FS, TW);
  ok("bottom-left x at margin", bl.x === M);
  ok("bottom-left y at margin", bl.y === M);
  const tc = stampPosition("top-center", W, H, M, FS, TW);
  ok("top-center x centered", Math.abs(tc.x - (W / 2 - TW / 2)) < 1e-9);
  ok("top-center y below top margin", Math.abs(tc.y - (H - M - FS)) < 1e-9);

  ok("range preview multi", stampRangePreview(5, 8) === "5–12");
  ok("range preview single", stampRangePreview(3, 1) === "3");
  ok("range preview empty", stampRangePreview(1, 0) === "—");
}

console.log("image-export");
{
  ok("three scales defined", EXPORT_SCALES.length === 3);
  ok("scales ascending", EXPORT_SCALES[0].scale < EXPORT_SCALES[1].scale && EXPORT_SCALES[1].scale < EXPORT_SCALES[2].scale);
  const d = exportDimensions(595.28, 841.89, 2);
  ok("2x doubles points", d.widthPx === 1191 && d.heightPx === 1684, JSON.stringify(d));
  const d1 = exportDimensions(612, 792, 1);
  ok("1x keeps points as pixels", d1.widthPx === 612 && d1.heightPx === 792);
  ok("image name", pageImageName("invoice", 3) === "invoice-p3.png");
  ok("image name first page", pageImageName("scan", 1) === "scan-p1.png");
}

console.log(`\npdf-tools: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
