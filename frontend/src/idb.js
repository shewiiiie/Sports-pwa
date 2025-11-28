// src/idb.js
export function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('tasks-db', 1);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('tasks')) {
        db.createObjectStore('tasks', { keyPath: 'id', autoIncrement: true });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function addTask(task) {
  const db = await openDB();
  const tx = db.transaction('tasks', 'readwrite');
  tx.objectStore('tasks').add(task);
  return tx.complete;
}

export async function getTasks() {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('tasks', 'readonly');
    const store = tx.objectStore('tasks');
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
  });
}

export async function updateTask(task) {
  const db = await openDB();
  const tx = db.transaction('tasks', 'readwrite');
  tx.objectStore('tasks').put(task);
  return tx.complete;
}

export async function deleteTask(id) {
  const db = await openDB();
  const tx = db.transaction('tasks', 'readwrite');
  tx.objectStore('tasks').delete(id);
  return tx.complete;
}
