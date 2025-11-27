<script>
    import { link } from "svelte-spa-router";

    export let params;
</script>

<main id="home">
    <h1>Hello welcome to the app !!!</h1>
    <p>Choose action:</p>

    <div class="actions">
        <a href="/posts" use:link><button class="action posts">Check feed</button></a>
        <a href="/post/add" use:link><button class="action new-post">Create a new post</button></a>
    </div>
</main>

<style lang="less"></style>