import { useState } from 'react'
import { useParams, useLoaderData } from 'react-router-dom';
import CommentsList from '../CommentsList';
import AddCommentForm from './AddCommentForm';
import cafes from '../Cafe-content';
import axios from 'axios'
import useUser from '../useUser'

export default function CafePage() { 
    const { name } = useParams();
    const { upvotes: initialUpvotes, comments: initialComments } = useLoaderData();
    const [upvotes, setUpvotes] = useState(initialUpvotes)
    const [comments, setComments] = useState(initialComments)

    const { isLoading, user } = useUser();

    const cafe = cafes.find(c => c.name === name);

    async function onUpvoteClicked() {
        const token = user && await user.getIdToken();
        const headers = token ? { authtoken: token } : {};
        const response = await axios.post('/api/cafes/' + name + '/upvote', null, { headers });
        const updatedCafeData = response.data
        setUpvotes(updatedCafeData.upvotes)
    }

    async function onAddComment({ nameText, commentText }) {
        const token = user && await user.getIdToken();
        const headers = token ? { authtoken: token } : {};
        const response = await axios.post('/api/cafes/' + name + '/comments', {
            postedBy: nameText,
            text: commentText,
        }, { headers });
        const updatedCafeData = response.data
        setComments(updatedCafeData.comments)
    }

    return (
    <>
        <h1>{cafe.title}</h1>
        {user && <button onClick={onUpvoteClicked}>Upvote</button>}
        <p>This article has {upvotes} upvotes! </p>
        {cafe.content.map(p => <p key={p}>{p}</p>)}
        {user 
        ? <AddCommentForm onAddComment={onAddComment} />
        : <p>Log in to add a coment</p>}
        <CommentsList comments = {comments} />
    </>
    ); 
}

export async function loader({ params }) {
      const response = await axios.get('/api/cafes/' + params.name)
      const { upvotes, comments } = response.data
      return { upvotes, comments };
}

