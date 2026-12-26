/**
 * Pure logic for the Organize Pages tool: drag-to-reorder + delete planning.
 * No DOM or PDF imports — safe to unit-test in Node.
 */

/**
 * Move an item within an order array (drag-and-drop reorder).
 * Returns a new array; out-of-range indices leave the order unchanged.
 */
export function moveItem<T>(order: T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    fromIndex >= order.length ||
    toIndex < 0 ||
    toIndex >= order.length ||
    fromIndex === toIndex
  ) {
    return [...order];
  }
  const next = [...order];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return next;
}

export interface OrganizePlan {
  /** Zero-based source page indices, in output order, excluding deleted pages. */
  outputIndices: number[];
  deletedCount: number;
  keptCount: number;
}

/**
 * Compute the final page list for pdf-lib's copyPages.
 *
 * `order` holds source page indices in display order (after drag reorders);
 * `deleted` holds source indices marked for deletion.
 * Indices outside [0, pageCount) are dropped so a stale UI state can never
 * corrupt the output.
 */
export function planPages(
  pageCount: number,
  order: number[],
  deleted: Set<number> | number[]
): OrganizePlan {
  const del = deleted instanceof Set ? deleted : new Set(deleted);
  const outputIndices = order.filter(
    (i) => Number.isInteger(i) && i >= 0 && i < pageCount && !del.has(i)
  );
  return {
    outputIndices,
    deletedCount: del.size,
    keptCount: outputIndices.length,
  };
}
