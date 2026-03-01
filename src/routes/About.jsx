import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPost } from '../features/post/postSlice';

const About = () => {
    const dispatch = useDispatch();
    const { post, status, error } = useSelector((state) => state.post);
    console.log(post, status);
    useEffect(() => {
        dispatch(fetchPost());
    }, [dispatch]);

    if (status == "pending") return <div>Pending...</div>;
    if (status == "rejected") return <div>Some Error Occured</div>
    return (
        <div>
            {
                post?.map((elem) => {
                    return (
                        <div key={elem.id}>
                            {elem.title}
                        </div>
                    )
                })
            }
        </div>
    )
}

export default About
