import express from 'express';
import AuthController from '../controllers/authControllers.js';
import BlogController from '../controllers/blogConroller.js';
import CategoryController from '../controllers/categoryControllers.js';
import multer from 'multer';
import checkAuth from '../middleware/authmiddleware.js';
const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, 'public/upload/');
    },
    filename: function(req,file,cb){
        cb(null , `${Date.now()}-${file.originalname}`);
    },
});
const upload = multer({storage: storage});
const router = express.Router();

router.post("/user/register",AuthController.userRegistration);
router.post("/user/login",AuthController.uerLogin);

// Protected Routes
router.get('/get/allblogs',checkAuth,BlogController.getAllBlogs);
router.post('/add/blog',upload.single("thumbnail"),checkAuth,BlogController.addNewBlog);
router.get('/get/blog/:id',checkAuth,BlogController.getSingleBlog);

router.get('/get/categories',checkAuth,CategoryController.getAllCategories);
router.post('/add/categories',checkAuth,CategoryController.addNewCategory);
router.put('/blogdelete/:id',checkAuth,BlogController.deleteblogs);


export default router;