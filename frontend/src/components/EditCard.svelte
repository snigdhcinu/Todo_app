<script>
	import { createEventDispatcher, onMount } from 'svelte';
	import { updateTask, deleteTask } from '../api/task.js';
	import { TASK_PRIORITIES, DEFAULT_PRIORITY } from '../types/tasks/tasksPriority.js';
	import { TASK_STATUSES, DEFAULT_STATUS } from '../types/tasks/taskStatuses.js';

	export let task = {};
	const dispatch = createEventDispatcher();

	// Form state
	let title = "";
	let details = "";
	let priority = DEFAULT_PRIORITY;
	let deadline = "";
	let currentStatus = DEFAULT_STATUS;
    let createdBy = "";

	let error = "";
	let loading = false;

	onMount(() => {
		if (task) {
			title = task.title ?? "";
			details = task.details ?? "";
			priority = task.priority ?? DEFAULT_PRIORITY;
			deadline = task.deadline ? new Date(task.deadline).toISOString().slice(0,16) : "";
			currentStatus = task.currentStatus ?? task.status ?? DEFAULT_STATUS;
            createdBy = task.createdBy;
		}
	});

	const handleSave = async () => {
		error = "";
		loading = true;
		try {
			const payload = {
				title: title.trim(),
				details: details?.trim() || "",
				priority,
				deadline: deadline ? new Date(deadline).toISOString() : null,
				currentStatus,
                createdBy,
			};
			await updateTask(task._id || task.id, payload);
			dispatch('save', { ...task, ...payload });
		} catch (err) {
			error = err?.message || "Failed to update task";
		} finally {
			loading = false;
		}
	};

	const handleDelete = async () => {
		error = "";
		loading = true;
		try {
			const createdBy = task?.createdBy ?? null;
			await deleteTask(task._id || task.id, createdBy);
			dispatch('delete', { id: task._id || task.id });
		} catch (err) {
			error = err?.message || "Failed to delete task";
		} finally {
			loading = false;
		}
	};

	const handleCancel = () => {
		dispatch('cancel');
	};

</script>
<div class="modal-bg">
	<div class="modal">
		<span class="close" title="Cancel" on:click={handleCancel}>&times;</span>
		<form on:submit|preventDefault={handleSave}>
			{#if error}
				<div class="error">{error}</div>
			{/if}
			<label for="title">Title *</label>
			<input id="title" type="text" bind:value={title} required />

			<label for="details">Details</label>
			<textarea id="details" bind:value={details}></textarea>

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
				<button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
				<button type="button" class="delete" on:click={handleDelete} disabled={loading}>Delete</button>
			</div>
		</form>
	</div>
</div>

<style lang="less">
	@primary-blue: #0366d6;
	@error-red: #b00020;
	@success-green: #0a7a0a;
	@text-dark: #000;
	@border-light: #ddd;
	@bg-white: #fff;

	.modal-bg {
		position: fixed;
		top: 0; left: 0; right: 0; bottom: 0;
		background: rgba(0,0,0,0.35);
		z-index: 1000;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.modal {
		min-width: 340px;
		max-width: 480px;
		background: rgba(255,255,255,0.95);
		border-radius: 14px;
		box-shadow: 0 8px 32px rgba(0,0,0,0.18);
		padding: 2rem 1.5rem 1.5rem 1.5rem;
		position: relative;
		color: @text-dark;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.close {
		position: absolute;
		top: 1rem;
		right: 1rem;
		font-size: 1.5rem;
		color: @text-dark;
		cursor: pointer;
		opacity: 0.7;
		&:hover { opacity: 1; }
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	label {
		font-weight: 600;
		margin-bottom: 0.25rem;
		color: @text-dark;
	}
	input[type="text"], textarea, select, input[type="datetime-local"] {
		width: 100%;
		padding: 0.5rem;
		border: 1px solid @border-light;
		border-radius: 4px;
		color: @text-dark;
		background: rgba(255,255,255,0.7);
		&:focus {
			outline: none;
			border-color: @primary-blue;
			box-shadow: 0 0 0 2px rgba(3,102,214,0.1);
		}
	}
	input[type="datetime-local"]::-webkit-calendar-picker-indicator {
		filter: invert(0.5);
		cursor: pointer;
	}
	textarea {
		min-height: 80px;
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
		display: flex;
		gap: 0.5rem;
		align-items: center;
		justify-content: flex-end;
		margin-top: 1rem;
	}
	.error {
		color: @error-red;
		font-weight: 500;
		margin-bottom: 0.5rem;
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
		&:hover:not([disabled]) { opacity: 0.9; }
		&[disabled] { opacity: 0.6; cursor: not-allowed; }
		&.delete {
			background: @error-red;
		}
	}
</style>