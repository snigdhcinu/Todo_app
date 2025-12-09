<script>
    import NewPost from "../components/NewPost.svelte";
</script>

<main>
    <NewPost />
</main>

<style lang="less">
    main {
        & {
            margin: 0;
            padding: 0;
            width: 100vw;
            height: 100vh;

            /* background texture */
            background-image: url("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80&fm=webp");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;

            /* soft overlay to keep content readable */
            position: relative;

            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
        }

        &::before {
            content: "";
            position: fixed;
            inset: 0;
            //background: rgba(255, 255, 255, 0.55); /* subtle bright wash */
            backdrop-filter: blur(2px);            /* gentle diffusion */
            z-index: -1;
        }

    }
</style>