import fs from "node:fs/promises";
import path from "node:path";
import { config } from "./config.js";

const dbFile = path.join(config.dataDir, "db.json");
let state = { users: [], conversations: [] };

export async function initStore() {
  await fs.mkdir(config.dataDir, { recursive: true });
  try { state = JSON.parse(await fs.readFile(dbFile, "utf8")); }
  catch { await persist(); }
}
async function persist() {
  await fs.writeFile(dbFile, JSON.stringify(state, null, 2), "utf8");
}
export const store = {
  users: () => state.users,
  conversations: () => state.conversations,
  async addUser(user) { state.users.push(user); await persist(); return user; },
  async addConversation(item) { state.conversations.push(item); await persist(); return item; },
  async updateConversation(id, update) {
    const item = state.conversations.find(x => x.id === id);
    if (!item) return null;
    Object.assign(item, update);
    await persist();
    return item;
  },
  findUserByEmail(email) { return state.users.find(x => x.email === email); },
  findUserById(id) { return state.users.find(x => x.id === id); }
};
await initStore();
