<script>
  import { createEventDispatcher } from 'svelte';
  import { createTask } from '../api/task.js';
  import { TASK_PRIORITIES, DEFAULT_PRIORITY } from '../types/tasks/tasksPriority.js';
  import { TASK_STATUSES, DEFAULT_STATUS } from '../types/tasks/taskStatuses.js';

  const dispatch = createEventDispatcher();

  let title = "";
  let details = "";
  let priority = DEFAULT_PRIORITY;
  let deadline = "";
  let currentStatus = DEFAULT_STATUS;

  let error = "";
  let success = "";
  let loading = false;

  const handleSubmit = async () => {
    error = "";
    success = "";

    if (!title || !title.trim()) {
      error = "Title is required";
      return;
    }

    loading = true;

    const payload = {
      title: title.trim(),
      details: details?.trim() || "",
      priority,
      deadline: deadline ? new Date(deadline).toISOString() : null,
      currentStatus,
    };

    try {
      const result = await createTask(payload);
      success = "Task created successfully.";
      dispatch('created', { task: result });

      // reset form
      title = "";
      details = "";
      priority = DEFAULT_PRIORITY;
      deadline = "";
      currentStatus = DEFAULT_STATUS;
    }
    catch (err) {
      console.error(err);
      error = err?.message || "Failed to create task";
    }
    finally {
      loading = false;
    }
  };
</script>

<div class="new-post">
  <form on:submit|preventDefault={handleSubmit}>
    {#if error}
      <div class="error">{error}</div>
    {/if}
    {#if success}
      <div class="success">{success}</div>
    {/if}

    <label for="title">Title *</label>
    <input id="title" type="text" bind:value={title} placeholder="Task title" required />

    <label for="details">Details</label>
    <textarea id="details" bind:value={details} placeholder="Optional details..."></textarea>

    <div class="row">
      <div class="col">
        <label for="priority">Priority</label>
        <select id="priority" bind:value={priority}>
          {#each TASK_PRIORITIES as p}
            <option value={p}>{p}</option>
          {/each}
        </select>
      </div>

      <div class="col">
        <label for="deadline">Deadline</label>
        <input id="deadline" type="datetime-local" bind:value={deadline} />
      </div>
    </div>

    <label for="status">Status</label>
    <select id="status" bind:value={currentStatus}>
      {#each TASK_STATUSES as s}
        <option value={s}>{s}</option>
      {/each}
    </select>

    <div class="actions">
      <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Create Task'}</button>
    </div>
  </form>
</div>

<style lang="less">
  .new-post { max-width: 640px; margin: 1rem auto; padding: 1rem; border: 1px solid #e6e6e6; border-radius: 6px; background: #fff; }
  label { display:block; margin: 0.5rem 0 0.25rem; font-weight:600 }
  input[type="text"], textarea, select, input[type="datetime-local"] { width:100%; padding:0.5rem; border:1px solid #ccc; border-radius:4px }
  textarea { min-height:100px }
  .row { display:flex; gap:0.5rem }
  .col { flex:1 }
  .actions { margin-top:0.75rem; display:flex; gap:0.5rem; align-items:center }
  .error { color:#b00020 }
  .success { color:#0a7a0a }
  button { padding:0.5rem 1rem; border-radius:4px; border: none; background:#0366d6; color:white }
  button[disabled] { opacity:0.6 }
</style>