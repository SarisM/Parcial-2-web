import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addComment } from '../store/CommentSlice'
import type { Comment } from '../types/types'

export default function CommentForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [body, setBody] = useState('')
    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        const newComment: Comment = {
            id: Math.random(),
            name,
            email,
            body
        }
        
        dispatch(addComment(newComment))
        navigate('/CommentList')
    }

    return (
        <div >
            <h1>Add New Comment</h1>
            <form onSubmit={handleSubmit}>
                <div >
                    <label>
                        Title:
                        <input 
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>
                </div>

                <div>
                    <label> 
                        Email:
                        <input  type="text" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                        </label>
                </div>

                <div>
                    <label >
                        Body:
                        <input type="number" value={body} onChange={(e) => setBody(e.target.value)} required  />
                    </label>
                </div>

                <div >
                    <button type="submit"> Add Comment</button>
                    <button type="button"onClick={() => navigate('/')}>Cancel</button>
                </div>
            </form>
        </div>
    )
}