const imageKit = require("imagekit");
const fs = require("fs");
const emptyTempFolder = require("../utils/emptyTempFolder.util");

const imageKitInstance = new imageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const uploadImage = async (file) => {
    try {
        console.log(file)
        const response = await imageKitInstance.upload({
            file: fs.readFileSync(file.path),
            fileName: file.originalname,
            folder: "portfolio-images"
        });
        return response;
    } catch (error) {
        console.error("Error uploading image:", error);
        throw new Error("Image upload failed");
    } finally{
        emptyTempFolder();
    }
};

const deleteImage = async (fileId) => {
    try {
        await imageKitInstance.deleteFile(fileId);
    } catch (error) {
        console.error("Error deleting image:", error);
        throw new Error("Image deletion failed");
    }
};

module.exports = {
    uploadImage,
    deleteImage
};