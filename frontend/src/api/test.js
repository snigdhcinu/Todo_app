const API_BASE = import.meta.env.DEV 
  ? 'http://localhost:3000'  // dev mode (Express backend)
  : '';                      // prod mode (same origin)

const checkServerHealth = async () => {
    try {
        const url = `${API_BASE}/api/health`;
        const response = await fetch(url);

        if (!response.ok)
            throw new Error("Server response not OK!!");

        return await response.json();
    }
    catch (err) {
        console.error({ err }, "error checking server health");
        return {};
    }
};

export { checkServerHealth };