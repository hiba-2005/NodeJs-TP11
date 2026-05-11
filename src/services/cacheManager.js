class CacheManager {
  constructor(defaultDuration = 60000) {
    this.storage = new Map();
    this.defaultDuration = defaultDuration;
  }

  save(key, value, duration) {
    const expiresAt = Date.now() + (duration || this.defaultDuration);

    this.storage.set(key, {
      value,
      expiresAt
    });
  }

  read(key) {
    const item = this.storage.get(key);

    if (!item) {
      return null;
    }

    if (item.expiresAt < Date.now()) {
      this.storage.delete(key);
      return null;
    }

    return item.value;
  }

  remove(key) {
    this.storage.delete(key);
  }

  clear() {
    this.storage.clear();
  }
}

const cacheManager = new CacheManager();

export default cacheManager;