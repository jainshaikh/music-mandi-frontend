import { createCn } from "cn/engine";
import tables from "./cn-tables";

/**
 * Class-name merging (clsx + tailwind-merge semantics) that knows the public
 * site's own `mm-*` theme tokens: see `cn.config.mjs` for what is registered
 * and why (CQ-01 / VIS-01 in docs/FRONTEND_AUDIT.md).
 *
 * The config is compiled ahead of time into `cn-tables.ts` (`pnpm cn:tables`),
 * so this ships the same engine-plus-tables runtime as the stock `cn` package
 * instead of compiling the config in the browser (DEC-047).
 */
export const cn = createCn(tables);
