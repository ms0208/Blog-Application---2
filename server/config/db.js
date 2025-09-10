import mongoose from 'mongoose';

const connectdatabase = async () =>{
 const res = await mongoose.connect('mongodb://127.0.0.1:27017/blogdb');
 if(res){
    console.log('MongoDB is connect')
} else{
    console.log('MongoDB is not coonect');
};
}
export default connectdatabase;
