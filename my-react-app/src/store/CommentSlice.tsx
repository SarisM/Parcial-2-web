import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Comment } from '../types/types'

interface CommentsState {
  comments: Comment[]
}

const initialState: CommentsState = {
  comments: []
}

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    setComment: (state, action: PayloadAction<Comment[]>) => {
      state.comments = action.payload
    },
    addComment: (state, action: PayloadAction<Comment>) => {
      state.comments.push(action.payload)
    },
    editComment: (state, action: PayloadAction<Comment>) => {
      const index = state.comments.findIndex(comment => comment.id === action.payload.id)
      if (index !== -1) {
        state.comments[index] = action.payload
      }
    },
    deleteComment: (state, action: PayloadAction<number>) => {
      state.comments = state.comments.filter(comment => comment.id !== action.payload)
    }
  }
})

export const { setComment, addComment, editComment, deleteComment } = commentsSlice.actions
export default commentsSlice.reducer
