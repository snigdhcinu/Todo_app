import HOME       from "./routes/Home.svelte";
import POSTS      from "./routes/Posts.svelte";
import CREATEPOST from "./routes/CreatePost.svelte";

const routes = {
    "/"         : HOME,
    "/posts"    : POSTS,
    "/post/add" : CREATEPOST
};

export default routes;