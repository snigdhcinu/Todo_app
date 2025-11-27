<script>
    import PostFeed from '../components/PostFeed.svelte';

    let feed;
</script>

<main>
    <section>
        <PostFeed />
    </section>
</main>

<style lang="less">
    body {
        & {
            /*
            margin: 0;
            padding: 0;
            width: 100vw;
            height: 100vh;
            */

            /* background texture */
            background-image: url("https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1920&fm=webp&q=80");
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;

            /* soft overlay to keep content readable */
            //position: relative;
        }

        &::before {
            /*
            content: "";
            position: fixed;
            inset: 0;
            */
            //background: rgba(255, 255, 255, 0.55); /* subtle bright wash */
            backdrop-filter: blur(2px);            /* gentle diffusion */
            z-index: -1;
        }

    }
</style>