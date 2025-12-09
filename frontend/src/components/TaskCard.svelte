<script>
  import { getContext } from "svelte";
  export let task = {};

  const MODAL_CONTEXT_KEY = "card-modal";

  const editModal = getContext (MODAL_CONTEXT_KEY);

  // asking modal manager to open edit-modal for this item.
  const handleClick = () => {
    editModal.openEditCardModal (task);
  }

  const fmt = (v) => {
    if (!v) return '-';
    try { return new Date(v).toLocaleString(); } catch { return String(v); }
  };
</script>

<div class="card" on:click={handleClick}>
  <div class="task">
    <div style="flex:1">
      <div class="title">{task.title}</div>
      {#if task.details}
        <div class="detail">{task.details}</div>
      {/if}
        <div class="meta-wrapper">
            <div class="meta-left">
                <span>Priority: {task.priority ?? '-'}</span>
                <span>Status: {task.currentStatus ?? task.status ?? '-'}</span>
                <span>Deadline: {fmt(task.deadline)}</span>
            </div>

            <div class="meta-right">
                <span>Created: {fmt(task.createdAt)}</span>
                <span style="font-size:0.9rem">By: {task.createdBy ?? '-'}</span>
            </div>
        </div>
    </div>
  </div>
</div>

<style lang="less">
  /* Glassy card wrapper */
  .card {
    background: rgba(0,0,0,0.55);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border: 1px solid rgba(255,255,255,0.06);
    border-radius: 8px;
    padding: 0.25rem;
    cursor: pointer;
  }

  .task {
    padding: 0.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

    .title {
        font-weight: 600;
        font-size: 1.3rem;
    }
    .detail {
        font-size: 1.1rem;
    }

    .meta-wrapper {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;

        .meta-left {
            color: #999;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-start;
        }

        .meta-right {
            color:#999;
            font-size: 0.9rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: flex-end;
        }
    }
</style>