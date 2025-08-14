import Components from '../models/Components.js';
import cloudinary from 'cloudinary';


cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});


export const getComponents = async (req, res) => {
  try {
    const data = await Components.findOne();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const saveComponents = async (req, res) => {
  try {
    const { headerTitle, navbarLinks, footer } = req.body;
    let headerImageUrl = req.body.headerImage;

    
    if (req.file) {
      const result = await cloudinary.v2.uploader.upload(req.file.path, {
        folder: "dashboard_images"
      });
      headerImageUrl = result.secure_url;
    }

    let data = await Components.findOne();
    if (data) {
      data.headerTitle = headerTitle;
      data.headerImage = headerImageUrl;
      data.navbarLinks = navbarLinks;
      data.footer = footer;
    } else {
      data = new Components({ headerTitle, headerImage: headerImageUrl, navbarLinks, footer });
    }

    await data.save();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
