<script lang="ts">
  /**
   * Native reader for `pub.leaflet.blocks.table`. Renders a semantic
   * <table>: the first row becomes <thead> when `headerRow` is set, and
   * everything else is <tbody>. Cell text goes through the shared facet
   * renderer so inline marks and links match the rest of the reader.
   */
  import LeafletFacets from "./LeafletFacets.svelte";
  import { SCHEMA, getFacets, getPlaintext, type Obj } from "#lib/utils/leafletReader.js";

  interface Props {
    block: Obj;
    footnoteNumbers: Record<string, number>;
  }
  let { block, footnoteNumbers }: Props = $props();

  type Cell = Obj;
  const rows = $derived(
    (Array.isArray(block.rows) ? (block.rows as Obj[]) : []).map((row) =>
      Array.isArray(row.cells) ? (row.cells as Cell[]) : [],
    ),
  );
  const hasHeader = $derived(block.headerRow === true && rows.length > 0);
  const bodyRows = $derived(hasHeader ? rows.slice(1) : rows);
  const striped = $derived(block.style === "striped");
  const bordered = $derived(block.borders === true);
  const alignments = $derived(Array.isArray(block.columnAlignments) ? (block.columnAlignments as unknown[]) : []);

  function alignClass(index: number): string {
    const value = alignments[index];
    return value === "center" || value === "right" ? `leaflet-table-${value}` : "leaflet-table-left";
  }
</script>

<div class="leaflet-table-wrap">
  <table class="leaflet-table" class:bordered class:striped>
    {#if hasHeader}
      <thead>
        <tr>
          {#each rows[0] as cell, c}
            <th scope="col" class={alignClass(c)}>
              <LeafletFacets plaintext={getPlaintext(cell)} facets={getFacets(cell)} schema={SCHEMA} {footnoteNumbers} />
            </th>
          {/each}
        </tr>
      </thead>
    {/if}
    <tbody>
      {#each bodyRows as row, r}
        <tr class:odd={striped && r % 2 === 1}>
          {#each row as cell, c}
            <td class={alignClass(c)}>
              <LeafletFacets plaintext={getPlaintext(cell)} facets={getFacets(cell)} schema={SCHEMA} {footnoteNumbers} />
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
