import axios from "axios"

export const fetchPosts = async () => {
    const post = await axios.get(`${import.meta.env.VITE_POST_URL}/posts`)
    return post.data;
}

