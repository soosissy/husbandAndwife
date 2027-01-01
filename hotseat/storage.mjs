// Independent of React, network services and server schemas.
export function createSaveStore(storage, key = "hotseat.save.v1") {
  function validate(value) {
    if (!value || value.version !== 1 || !value.state || typeof value.state !== "object" || Array.isArray(value.state)) {
      throw new Error("Unsupported or invalid save file");
    }
    return value;
  }
  function decode(raw) { return validate(JSON.parse(raw)); }
  return {
    load() {
      const raw = storage.getItem(key);
      return raw === null ? null : decode(raw).state;
    },
    save(state) {
      const raw = JSON.stringify(validate({version: 1, state}));
      storage.setItem(key, raw);
      return raw;
    },
    export() { return storage.getItem(key); },
    import(raw) {
      const value = decode(raw);
      storage.setItem(key, JSON.stringify(value));
      return value.state;
    },
    clear() { storage.removeItem(key); }
  };
}
