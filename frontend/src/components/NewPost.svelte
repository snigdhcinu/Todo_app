<script>
  import { createEventDispatcher } from 'svelte';
  import {pop} from "svelte-spa-router"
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

  const goBack = () => {
    pop();
  }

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

    <div class="row">
      <div class="col">
        <label for="title">Title *</label>
        <input id="title" type="text" bind:value={title} placeholder="Task title" required />
      </div>

      <div class="col">
        <label for="status">Status</label>
        <select id="status" bind:value={currentStatus}>
          {#each TASK_STATUSES as s}
            <option value={s}>{s}</option>
          {/each}
        </select>
      </div>
    </div>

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

    <div class="actions">
      <button class="back" on:click={goBack}>Back</button>
      <button class="submit" type="submit" disabled={loading}>{loading ? 'Saving...' : 'Create Task'}</button>
    </div>
  </form>
</div>

<style lang="less">
  // Color variables
  @primary-blue: #0366d6;
  @error-red: #b00020;
  @success-green: #0a7a0a;
  @text-dark: #000;
  @text-light: #666;
  @border-light: #ddd;
  @bg-white: #fff;

  .new-post {
    width: 50%;
    max-width: 640px;
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.55);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    color: @text-dark;
    display: flex;
    flex-direction: column;

    form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    label {
      display: block;
      margin: 0.5rem 0 0.25rem;
      font-weight: 600;
      color: @text-dark;
    }

    input[type="text"],
    textarea,
    select,
    input[type="datetime-local"] {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid @border-light;
      border-radius: 4px;
      color: @text-dark;
      background: rgba(255, 255, 255, 0.7);

      &:focus {
        outline: none;
        border-color: @primary-blue;
        box-shadow: 0 0 0 2px rgba(3, 102, 214, 0.1);
      }
    }

    // Style the datetime picker icon
    input[type="datetime-local"]::-webkit-calendar-picker-indicator {
      filter: invert(0.5);
      cursor: pointer;
    }

    textarea {
      min-height: 100px;
      resize: vertical;
    }

    .row {
      display: flex;
      gap: 0.5rem;
    }

    .col {
      flex: 1;
    }

    .actions {
      margin-top: 0.75rem;
      display: flex;
      gap: 0.5rem;
      align-items: center;
      justify-content: space-between;
    }

    .error {
      color: @error-red;
      font-weight: 500;
    }

    .success {
      color: @success-green;
      font-weight: 500;
    }

    button {
      padding: 0.5rem 1rem;
      border-radius: 4px;
      border: none;
      background: @primary-blue;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s ease;

      &:hover:not([disabled]) {
        opacity: 0.9;
      }

      &[disabled] {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  }
</style>