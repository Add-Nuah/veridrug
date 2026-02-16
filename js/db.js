// Initial Data
const initialData = {
    admins: [{ email: "admin@veridrug.com", password: "password123" }],
    drugs: []
};

// 1. Get current data from LocalStorage (fast cache)
export const getDB = () => {
    const data = localStorage.getItem('veridrug_db');
    return data ? JSON.parse(data) : initialData;
};

// 2. Save to LocalStorage
export const saveDB = (data) => {
    localStorage.setItem('veridrug_db', JSON.stringify(data));
};

// 3. NEW: The File System Access Logic
let fileHandle = null;

export const connectFile = async () => {
    try {
        // Opens a dialog to pick/create a file
        [fileHandle] = await window.showOpenFilePicker({
            types: [{ description: 'JSON Database', accept: { 'application/json': ['.json', '.txt'] } }],
        });
        
        // Read the initial content of that file
        const file = await fileHandle.getFile();
        const content = await file.text();
        
        if (content) {
            const data = JSON.parse(content);
            saveDB(data); // Sync local storage with file
            return data;
        }
    } catch (err) {
        console.error("File connection failed", err);
    }
};

export const syncToFile = async () => {
    if (!fileHandle) {
        console.warn("No file connected. Saving to browser memory only.");
        return;
    }
    const data = JSON.stringify(getDB(), null, 2);
    const writable = await fileHandle.createWritable();
    await writable.write(data);
    await writable.close();
};

export const checkAuth = () => {
    if (!sessionStorage.getItem('admin_session')) window.location.href = 'login.html';
};