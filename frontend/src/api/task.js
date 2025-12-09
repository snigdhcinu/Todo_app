const API_BASE = import.meta.env.DEV 
  ? 'http://localhost:3000'  // dev mode (Express backend)
  : '';                      // prod mode (same origin)

// GET
const getTasks = async () => {
    // TODO: @snigdh | add filters via query_string
    try {
        const url  = `${API_BASE}/api/tasks`;
        const body = {};

        const response = await _makeRequest (url, body);
        return response;
    }
    catch (err) {
        console.error({ err }, "error getting tasks");
        throw err;
    }
}

// TODO: @snigdh | implement this
const getTask  = async (id) => {
    try {
        const url  = `${API_BASE}/api/tasks/${id}`;
    }
    catch (err) {

    }
    throw new Error ("not yet implemented");
}

// POST
const createTask = async (data) => {
    const url  = `${API_BASE}/api/tasks/add`;
    const body = _extractApiBody ("create", data);
    const options = {
        headers : { "Content-Type": "application/json" },
        method  : "POST",
        body    : JSON.stringify (body),
    };

    try {
        const result = await _makeRequest(url, options);
        return result;
    }
    catch (err) {
        console.error ({ err }, "error creating task");
        throw err;
    }
}

// PATCH
const updateTask = async (id, data) => {
    const url  = `${API_BASE}/api/tasks/update/${encodeURIComponent(id)}`;
    const body = _extractApiBody ("update", data);
    const options = {
        headers : { "Content-Type": "application/json" },
        method  : "PATCH",
        body    : JSON.stringify (body),
    };

    try {
        const result = await _makeRequest(url, options);
        return result;
    }
    catch (err) {
        console.error ({ err }, "error updating task");
        throw err;
    }
}

// DELETE
// Accepts id and optional createdBy to include in query string
const deleteTask = async (id, createdBy) => {
    let url  = `${API_BASE}/api/tasks/delete/${encodeURIComponent(id)}`;
    if (createdBy) {
        const sep = url.includes('?') ? '&' : '?';
        url = `${url}${sep}createdBy=${encodeURIComponent(createdBy)}`;
    }
    else {
        const err = new Error ("createdBy missing");
        console.error ({ err }, "error deleting task");
        throw err;
    }

    const options = {
        method  : "DELETE",
    };

    try {
        const result = await _makeRequest(url, options);
        return result;
    }
    catch (err) {
        console.error ({ err }, "error deleting task");
        throw err;
    }
}

// __helper_methods
const _makeRequest = async (url, opts = {}) => {
        const response = await fetch(url, opts);

        if (!response.ok) {
            console.error ({ response }, "error response object");
            throw new Error("Server response not Ok for: ", url);
        }

        return await response.json();
}

const _extractApiBody = (type, data) => {
    switch (type) {
        case "create":
            return _extractCreateBody (data);

        case "update":
            return _extractUpdateBody (data);

        default:
            console.warn ("unknown/unhandled error type");
            break;
    }
}

// TODO: @snigdh | implement mechanism for createdBy
// remove "root" once users implemented
const _extractCreateBody = (data) => {
    const body = {
        title         : data?.title || "",
        details       : data?.details || "",
        createdAt     : new Date().toISOString(),
        createdBy     : data?.userId || "root",
        priority      : data?.priority || "tomorrow",
        deadline      : data?.deadline || null,
        currentStatus : data?.currentStatus || "pending",
    };

    if (_isBodyValid (body))
        return body;
}

const _extractUpdateBody = (data) => {
    const body = {
        ...data
    };
    // TODO: @snigdh | perform projection here to filter out unwanted keys

    if (_isBodyValid (body))
        return body;
}

// TODO: @snigdh | perform data-validation here
const _isBodyValid = (body) => {
    return Boolean(Object.keys(body).length);
}

export {
    getTask,
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};