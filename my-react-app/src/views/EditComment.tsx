import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { editComment } from '../store/CommentSlice'
import type { RootState } from '../store/store'
import type { Comment } from '../types/types'

export default function EditCommentForm() {
    const { id } = useParams()
    const comments = useSelector((state: RootState) => state.comments.comments)
    const comment = comments.find(b => b.id === Number(id))
    
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [body, setBody] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        if (comment) {
            setName(comment.name)
            setEmail(comment.email)
            setBody(comment.body)
        }
    }, [comment])



    if (!comment) {
        return (
            <div>
                <h1>comment not found</h1>
                <button onClick={() => navigate('/')}>Go back</button>
            </div>
        )
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        const updatedComment: Comment = {
            id: comment.id,
            name,
            email,
            body
        }
        
        dispatch(editComment(updatedComment))
        navigate('/')
    }

    return (
        <div >
            <h1>Edit Comment</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        comment:
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </label>
                </div>

                <div>
                    <label>
                        email:
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                </div>

                <div >
                    <label>
                        Body
                        <input type="number" value={body}  onChange={(e) => setBody(e.target.value)} required/>
                    </label>
                </div>

                <div >
                    <button  type="submit">Save</button>
                    <button 
                        type="button"
                        onClick={() => navigate('/')}>Cancel</button>
                </div>
            </form>
        </div>
    )
}