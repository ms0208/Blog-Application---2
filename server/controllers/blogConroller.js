import blogModel from '../models/blogmodel.js';
class BlogController {
    static getAllBlogs = async (req, res) => {
        try {
            const fetchAllBlogs = await blogModel.find({ user: req.user._id });
            return res.status(200).json(fetchAllBlogs);
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    };
    static addNewBlog = async (req, res) => {
        const { title, category, description } = req.body;
        try {
            if (title && category && description) {
                const addBlog = new blogModel({
                    title: title,
                    description: description,
                    category: category,
                    thumbnail: req.file.filename,
                    user: req.user._id,
                });
                const saveBlog = await addBlog.save();
                if (saveBlog) {
                    return res.status(200).json({ message: "Blog added succesfully" });

                }
            } else {
                return res.status(400).json({ message: 'All fields are required' });
            }
        } catch (error) {

        }
    };
    static getSingleBlog = async (req, res) => {
        const { id } = req.params;
        try {
            if (id) {
                const fetchBlog = await blogModel.findById(id);
                return res.status(200).json(fetchBlog);
            } else {
                return res.status(400).json({ message: "Invalid URL" });
            }
        } catch (error) {
            return res.status(400).json({ message: error.message });
        }
    };
    static deleteblogs = async (req,res) =>{
        const {id} = req.params;
        try{
            if(id){
                const deleteblog = await blogModel.findByIdAndDelete(id);
                return res.status(200).json({message: "Blog is delete"});
            }else{
                return res.status(400).json({message:"Blog is not delete"})
            }
        }catch(error){
            return res.status(400).json({message:error.message});
        }
    }
}

export default BlogController;