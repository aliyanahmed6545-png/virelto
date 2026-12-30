// backend/ has no node_modules of its own, so it gets Mongoose from here. This also makes sure
// the whole website shares one copy: a second copy would have models without a connection.
export { default, Schema } from "mongoose";
export type { ClientSession, Model, Types } from "mongoose";
