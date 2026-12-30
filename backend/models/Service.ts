import { catalogSchema, defineModel } from "./shared";

/** Work that is not telecom, such as web development. */
export const Service = defineModel("Service", catalogSchema());
