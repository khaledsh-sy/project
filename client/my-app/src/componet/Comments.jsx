import React, { useState } from 'react'

const Comments = ({ UserConncted, handleOnSubmitComments, dataComments }) => {
    const [comments, setComments] = useState({
        content: "",
        name:UserConncted.username,
        id_user: UserConncted?.id || null
    })
      const handleSubmit = (e) => {
        e.preventDefault()
        handleOnSubmitComments(e, comments)
        setComments({
            ...comments,
            content: ""
        })
    }

    return (
        <div>
            <div className="min-vh-100 bg-dark d-flex flex-column justify-content-start align-items-center py-4">

                <form 
                  className="w-100 px-3 mb-4"  
                  onSubmit={handleSubmit} 
                  style={{ maxWidth: "800px" }}
                >
                    <div className="mb-3">
                        <label htmlFor="comment" className="form-label text-light">Your Comment</label>
                        <textarea
                            className="form-control bg-secondary text-light border-0"
                            id="comment"
                            onChange={(e) => setComments({ ...comments, content: e.target.value })}
                              value={comments.content}
                            rows="6"
                         placeholder="Write your comment..."
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Submit Comment</button>
                </form>


                <div className="w-100 px-3" style={{ maxWidth: "800px" }}>
                    {dataComments && dataComments.length > 0 ? (   //  condition ? valueIfTrue he make this  : valueIfFalse he make it 
                        dataComments.map((cmt) => (
                            <div 
                             
                              className="mb-3 p-3 bg-secondary text-light rounded"
                            >
                                <strong>Username: {cmt.name}</strong>
                                <p> <strong>CONTENT:  </strong> {cmt.content}</p>
                                <p>
                                  <strong>DATE: </strong>
                                      {new Date(cmt.createdAt).toLocaleString()/* the server send date with iso form we use date to change it */} 
                                         </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-light">No comments yet</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Comments
