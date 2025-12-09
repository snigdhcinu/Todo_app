<script>
  import { onMount, onDestroy, setContext } from 'svelte';
  import { getTasks } from '../api/task.js';
  import TaskCard from './TaskCard.svelte';
  import EditCard from './EditCard.svelte';

  // public state
  let tasks = [];
  let loading = false;
  let error = '';

  const MODAL_CONTEXT_KEY = "card-modal";
  let selectedTask = null;
  let isEditModalOpen = false;

  const openEditCardModal = (task) => {
    selectedTask = task;
    isEditModalOpen = true;
  }

  const closeEditCardModal = () => {
    selectedTask = null;
    isEditModalOpen = false;
  }

  setContext (MODAL_CONTEXT_KEY, {
    openEditCardModal,
    closeEditCardModal,
  });

  const handleSave = (event) => {
    const updated = event.detail; // updated card from EditCard

    tasks = tasks.map((item) =>
      item = item.id === updated.id ? updated : item
    );

    closeEditCardModal();
  }

  const handleCancel = () => {
    closeEditCardModal();
  }

  // fetch function kept separate so we can change API call easily
  const fetchTasks = async () => {
    loading = true;
    error = '';
    try {
        const res = await getTasks();
        // assume API returns an array; fallback to empty
        tasks = Array.isArray(res) ? res : (res?.data || []);
    } catch (err) {
        console.error('Error fetching tasks', err);
        error = err?.message || 'Failed to load tasks';
        tasks = [];
    } finally {
        loading = false;
    }
  };

  // helper to add a single task to the list (useful when a new task is created)
  export function addTask(task) {
    if (!task) return;
    // put newest at the top
    tasks = [task, ...tasks];
  }

  // allow parent components to refresh the list by calling this
  export function refresh() {
    return fetchTasks();
  }

  // Listen for a global event so parent can re-dispatch or any creator can notify
  const onGlobalTaskCreated = (e) => {
    // support both detail.task and the task itself
    const task = e?.detail?.task ?? e?.detail ?? null;
    if (task) addTask(task);
  };

  onMount(() => {
    fetchTasks();
    window.addEventListener('task-created', onGlobalTaskCreated);
  });

  onDestroy(() => {
    window.removeEventListener('task-created', onGlobalTaskCreated);
  });
</script>

<div class="feed">
  {#if loading}
    <div class="empty">Loading tasks...</div>
  {:else if error}
    <div class="empty">Error: {error}</div>
  {:else if tasks.length === 0}
    <div class="empty">No tasks yet.</div>
  {:else}
    <div class="feed-posts">
        {#each tasks as t (t._id || t.id)}
            <TaskCard task={t} />
        {/each}
    </div>
    {#if selectedTask && isEditModalOpen}
        <EditCard
            task={selectedTask}
            on:save={handleSave}
            on:cancel={handleCancel}
        />
    {/if}
  {/if}
</div>

<!--
  Usage notes:
  - Parent can import and call `refresh()` or `addTask(task)` via a component ref:
      <PostFeed bind:this={feed} />
      feed.addTask(task)

  - Alternatively, parent can re-dispatch a global event when NewPost emits created:
      // in Posts.svelte when handling NewPost's `created` event:
      const onCreated = (e) => { window.dispatchEvent(new CustomEvent('task-created', { detail: e.detail })); }
-->

<style lang="less">
    .feed {
        margin: 1rem auto;

        &-posts {
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: space-around;
            gap: 10px;
            flex-wrap: wrap;
        }
    }
    .empty { text-align:center; color:#666; padding:1rem }
</style>