const key = "aas-core.library.v1";
const valid = (id) => typeof id === "string" && /^[a-z0-9._-]{1,256}$/.test(id);
export function library(getStorage) {
  let storage,
    data = { favorites: [], stacks: [] };
  function read() {
    const raw = storage.getItem(key);
    if (!raw) return { favorites: [], stacks: [] };
    const value = JSON.parse(raw);
    if (
      !Array.isArray(value.favorites) ||
      !value.favorites.every(valid) ||
      !Array.isArray(value.stacks) ||
      !value.stacks.every(
        (s) =>
          typeof s.name === "string" &&
          s.name.length <= 60 &&
          Array.isArray(s.ids) &&
          s.ids.length > 0 &&
          s.ids.length <= 6 &&
          s.ids.every(valid),
      )
    )
      throw Error("Invalid saved data");
    return value;
  }
  try {
    storage = getStorage();
    data = read();
  } catch {
    storage = null;
  }
  return {
    get data() {
      return data;
    },
    get persistent() {
      return !!storage;
    },
    reload() {
      if (storage)
        try {
          data = read();
        } catch {
          storage = null;
        }
    },
    change(update) {
      this.reload();
      update(data);
      if (storage)
        try {
          storage.setItem(key, JSON.stringify(data));
        } catch {
          storage = null;
        }
      return storage
        ? ""
        : "Storage unavailable. Changes last only in this view.";
    },
  };
}
