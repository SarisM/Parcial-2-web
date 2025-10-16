import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { RootState } from '../store/store'
import { deleteComment, setComment } from '../store/CommentSlice'
import getAllComments from '../utils/utils'
import type { Comment } from '../types/types'
import type { APIComment } from '../types/types'

export default function CommentList() {
    const comments = useSelector((state: RootState) => state.comments.comments)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        if (comments.length === 0) {
            getAllComments().then((data) => {
                if (data) {
                    const transformedComments: Comment[] = data.map((apiComment: APIComment) => ({
                        id: apiComment.id,
                        name: apiComment.name,
                        email: apiComment.email,
                        body: apiComment.body
                    }))
                    dispatch(setComment(transformedComments))
                }
            })
        }
    }, [comments.length, dispatch])

    const handleDelete = (id: number) => {
        dispatch(deleteComment(id))
    }

    const handleEdit = (id: number) => {
        navigate(`/edit/${id}`)
    }

    return (
        <div >
            <h1>Comments imaginarios</h1>
            <button onClick={() => navigate('/add')}>Add Comment</button>
            {comments.length === 0 ? (
                <p>No Comments available. Add some comments!</p>
            ) : (
                <ul>
                    {comments.map((comment) => (
                        <li key={comment.id} >
                            <div>
                                <h3>name: {comment.name}</h3>
                                <p >email: {comment.email}</p>
                                <p>comment: {comment.body}</p>
                            </div>
                            <div>
                                <button onClick={() => handleEdit(comment.id)} >Edit </button>
                                <button  onClick={() => handleDelete(comment.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}