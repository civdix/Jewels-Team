import { useState } from 'react';
import axios from 'axios';

const CLOUDINARY_CLOUD_NAME = "dxweby5rk"
const CLOUDINARY_API_KEY = "524628146221277"
const CLOUDINARY_API_SECRET = "DWdbjuKVqZRq7AK4EYCLMq-1I8Y"
const CLOUDINARY_UPLOAD_PRESET = "t3ftzbug"

const useUploadToCloudinary = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const uploadMedia = async (file, fileType = 'image') => {
    try {
      setIsUploading(true);
      setError(null);
  
  
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
  
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${fileType}/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
  
      setIsUploading(false);
      return response.data.secure_url;
    } catch (err) {
      setError(err.message);
      setIsUploading(false);
      throw err;
    }
  };
  

  const uploadMultipleMedia = async (mediaFiles, type='image') => {
    try {
      setIsUploading(true);
      setError(null);
  
      const uploadPromises = mediaFiles.map(( uri ) => uploadMedia(uri, type));
      const uploadedUrls = await Promise.all(uploadPromises);
  
      setIsUploading(false);
      return uploadedUrls;
    } catch (err) {
      setError(err.message);
      setIsUploading(false);
      throw err;
    }
  };
  
  return {
    uploadMedia,
    uploadMultipleMedia,
    isUploading,
    error,
  };
};

const getExtensionFromUri = (uri) => {
  const match = uri.match(/\.([a-zA-Z0-9]+)(\?|$)/);
  return match ? match[1].toLowerCase() : null;
};

export default useUploadToCloudinary;
