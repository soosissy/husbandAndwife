// Generic local save repository. No server or external dependencies.
const DB = "browser-edition";
const STORE = "saves";
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("Close other game tabs and retry."));
  });
}
async function transaction(mode, operation) {
  const db = await openDatabase();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const request = operation(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error || new Error("Save transaction aborted"));
      tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}
export const saves = {
  get: id => transaction("readonly", store => store.get(id)),
  put: (id, state) => transaction("readwrite", store => store.put(state, id)),
  remove: id => transaction("readwrite", store => store.delete(id)),
  keys: () => transaction("readonly", store => store.getAllKeys())
};
export function encodeSave(state) {
  return JSON.stringify({ format: "browser-edition", version: 1, state }, null, 2);
}
export function decodeSave(text, validate) {
  const data = JSON.parse(text);
  if (!data || data.format !== "browser-edition" || data.version !== 1 ||
      !validate(data.state)) throw new Error("Invalid or unsupported save file");
  return data.state;
}
