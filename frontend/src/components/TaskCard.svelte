<script>
  export let task = {};

  const fmt = (v) => {
    if (!v) return '-';
    try { return new Date(v).toLocaleString(); } catch { return String(v); }
  };
</script>

<style>
  .task { padding: 0.75rem; border-bottom: 1px solid #eee; display:flex; gap:0.75rem }
  .meta { color:#666; font-size:0.9rem }
  .title { font-weight:600 }
</style>

<div class="task">
  <div style="flex:1">
    <div class="title">{task.title}</div>
    {#if task.details}
      <div>{task.details}</div>
    {/if}
    <div class="meta">
      <span>Priority: {task.priority ?? '-'}</span>
      &nbsp;•&nbsp;
      <span>Status: {task.currentStatus ?? task.status ?? '-'}</span>
      &nbsp;•&nbsp;
      <span>Deadline: {fmt(task.deadline)}</span>
    </div>
  </div>
  <div style="width:180px; text-align:right; color:#666">
    <div>Created: {fmt(task.createdAt)}</div>
    <div style="font-size:0.9rem">By: {task.createdBy ?? '-'}</div>
  </div>
</div>
