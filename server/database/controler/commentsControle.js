const db = require('../index');
module.exports = {
  getAllComments: async (req, res) => {
    try {
        const comments = await db.comments.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.json(comments);
    } catch (error) {
        console.error('Error fetching comments:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
},

    getCommentById: async (req, res) => {
        try {
            const { id } = req.params;
            const comment = await db.comments.findByPk(id);

            if (comment) {
                res.json(comment);
            } else {
                res.status(404).json({ error: 'Comment not found' });
            }
        } catch (error) {
            console.error('Error fetching comment by ID:', error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    },

    createComment: async (req, res) => {
     

        try {
            const newComment = await db.comments.create(req.body);
            res.status(201).json(newComment);
        } catch (error) {
            console.error('Error creating comment:', error);
            
        }
    },

  updateComment: async (req, res) => {
    const { id } = req.params;
    try {
        await db.comments.update(req.body, { where: { id } });
        res.status(200).json({ message: 'Comment updated successfully' });
    } catch (error) {
        console.error('Error updating comment:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
},

    deleteComment: async (req, res) => {
        const { id } = req.params;

        try {
            const deleted = await db.comments.destroy({
                where: { id }
            });

            if (deleted) {
                res.status(204).send("Comment deleted");
            } else {
                res.status(404).json({ error: 'Comment not found' });
            }
        } catch (error) {
            console.error('Error deleting comment:', error);
           
        }
    }
};
