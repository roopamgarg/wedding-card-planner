import assert from "node:assert/strict";
import { canTransition } from "./delivery-fsm.ts";

assert.equal(canTransition("queued", "sent"), true);
assert.equal(canTransition("sent", "opened"), true);
assert.equal(canTransition("opened", "sent"), false);
assert.equal(canTransition("link_ready", "user_confirmed_sent"), true);

console.log("delivery-fsm: ok");
