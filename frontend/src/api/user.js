const API_BASE = import.meta.env.DEV 
  ? 'http://localhost:3000'  // dev mode (Express backend)
  : '';                      // prod mode (same origin)

// GET
const getUsers = async () => {
    // TODO: @snigdh | add filters via query_string
    try {
        const url  = `${API_BASE}/api/users`;
        const body = {};

        const response = await _makeRequest (url, body);
        return response;
    }
    catch (err) {
        console.error({ err }, "error getting users");
        throw err;
    }
}

// GET by ID
const getUser = async (id) => {
    try {
        const url  = `${API_BASE}/api/users/${encodeURIComponent(id)}`;
        const options = {
            method  : "GET",
        };

        const result = await _makeRequest(url, options);
        return result;
    }
    catch (err) {
        console.error ({ err }, "error getting user");
        throw err;
    }
}

// POST
const createUser = async (data) => {
    const url  = `${API_BASE}/api/users/add`;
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
        console.error ({ err }, "error creating user");
        throw err;
    }
}

// PATCH
const updateUser = async (id, data) => {
    const url  = `${API_BASE}/api/users/update/${encodeURIComponent(id)}`;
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
        console.error ({ err }, "error updating user");
        throw err;
    }
}

// DELETE
const deleteUser = async (id) => {
    const url  = `${API_BASE}/api/users/delete/${encodeURIComponent(id)}`;
    const options = {
        method  : "DELETE",
    };

    try {
        const result = await _makeRequest(url, options);
        return result;
    }
    catch (err) {
        console.error ({ err }, "error deleting user");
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

// TODO: @snigdh | implement user creation validation
const _extractCreateBody = (data) => {
    const body = {
        name     : data?.name || "",
        email    : data?.email || "",
        password : data?.password || "",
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
    getUser,
    getUsers,
    createUser,
    updateUser,
    deleteUser,
};
