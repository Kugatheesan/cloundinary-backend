import mongoose from 'mongoose';

const ComponentsSchema = new mongoose.Schema({
  headerTitle: String,
  headerImage: String,
  navbarLinks: [
    { label: String, url: String }
  ],
  footer: {
    email: String,
    phone: String,
    address: String
  }
});

export default mongoose.model('Components', ComponentsSchema);
