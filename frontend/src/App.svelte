<script>
  // LIBRARY
  import { onMount }         from "svelte";
  import Router, { replace } from "svelte-spa-router";

  // API
  import { checkServerHealth } from "./api/test";

  // MODULES
  import routes from "./routesMap";

  const UNKNOWN = "Unknown";
  let result = {};

  onMount (async() => {
    result = await checkServerHealth ();
    console.log ({ result }, "server connection status, redirecting to home");
    replace("/");
  });
</script>

<main>
  <Router {routes}/>
</main>

<style lang="less">
</style>
