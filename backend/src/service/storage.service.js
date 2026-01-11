const ImageKit = require("imagekit");

//ye sab developers option me milega teeno keys
const imagekit = new ImageKit({
  publicKey: process.env.PUBLIC,     // Found in ImageKit dashboard
  privateKey: process.env.PRIVATE,   // Keep this secret
  urlEndpoint: process.env.URL  // Your endpoint
});

async function uploadFile(file, filename, folder = "complaints") {
  try {
    const response = await imagekit.upload({
      file,
      fileName: filename,
      folder
    });
    return response;
  } catch (err) {
    console.error("Image upload failed:", err);
    throw new Error("Failed to upload file");
  }
}

module.exports = uploadFile;
