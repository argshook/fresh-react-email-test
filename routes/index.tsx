import { define } from "../utils.ts";
import { Text } from "@react-email/components";

// `deno task dev` renders `hello` correctly
// but
// `deno task build` fails with
//
// ✗ Build failed in 1.64s
//  error during build:
//  [commonjs--resolver] Missing "./compat/server.browser" specifier in "preact" package

export default define.page(function Home() {
  return <Text>hello</Text>;
});
