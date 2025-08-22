
const ffmpeg = require("fluent-ffmpeg");
const path = require("path");
const fs = require("fs");
const Video = require("../models/video");
const video = require("../models/video");

const uploadVideo = async (req, res) => {
  try {
    const { title, description, tags } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    //console.log(req.file)
    const videoPath = path.resolve(req.file.path);//✅ req.file.path is set by multer when you upload a file (e.g., upload.single("video")).
    //path.resolve() makes it an absolute path (full file system path) to avoid errors in different environments.
    const timestamp = Date.now();
    const processedVideoPath = path.resolve(`upload/video/processed_${timestamp}.mp4`);
    const thumbnailPath = path.resolve(`upload/thumbnail/thumb_${timestamp}.png`);
    //Relative paths to save in DB and use on frontend
    const relativeVideoUrl = `upload/video/processed_${timestamp}.mp4`;
    const relativeThumbnailUrl = `upload/thumbnail/thumb_${timestamp}.png`;

    // //Ensure output directories exist
    // fs.mkdirSync(path.dirname(processedVideoPath), { recursive: true });
    // fs.mkdirSync(path.dirname(thumbnailPath), { recursive: true });

    ffmpeg(videoPath)
      .outputOptions([
        "-vf scale='trunc(oh*a/2)*2:720'",//width = height × (input_width / input_height)input width and height means video's original width and height
      ])
      //  .on("start", (commandLine) => {
      //     console.log("FFmpeg command:", commandLine);
      //   })
      //   .on("stderr", (stderrLine) => {
      //     console.log("FFmpeg stderr output:", stderrLine);
      //   })
      .save(processedVideoPath)
      .on("end", async () => {
        const newVideo = new Video({
          user: req.user.id,
          title,
          description,
          videourl: relativeVideoUrl,
          thumbnailurl: relativeThumbnailUrl,
          tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
        });

        await newVideo.save();

        // Remove original uploaded video file to save space (optional)
        fs.unlink(videoPath, (err) => {
          if (err) console.error("Error deleting original file:", err);
        });

        res.status(201).json({
          message: "Video uploaded and processed successfully",
          video: newVideo,
        });

        // Generate thumbnail after responding to client
        ffmpeg(processedVideoPath)
          .screenshots({
            timestamps: ["5"],
            filename: path.basename(thumbnailPath),
            folder: path.dirname(thumbnailPath),
            size: "320x240",
          })
          .on("end", () => {
            console.log("Thumbnail generated successfully");
          })
          .on("error", (err) => {
            console.error("Thumbnail generation error:", err);
          });
      })//here finishes
      .on("error", (err) => {
        console.error("FFmpeg processing error:", err);
        fs.unlink(videoPath, () => { });
        res.status(500).json({ message: "Video processing failed" });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().populate("user", "name profilePicture").sort({ createdAt: -1 });
    if (videos.length === 0) {
      return res.status(404).json({ message: "No videos found" });
    }
    res.status(200).json({ videos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

const deleteVideo = async (req, res) => {
  const videoid = req.params.id;
  try {
    //console.log(videoid)
    const video = await Video.findById(videoid);
    //console.log(video)
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }
    if (video.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not authorized to delete this video" });
    }
    await Video.findByIdAndDelete(videoid)
    // Optionally, delete the video file from the server
    fs.unlink(video.videourl, (err) => {
      if (err) console.log("Error deleting video file:", err.message);

    })
    fs.unlink(video.thumbnailurl, (err) => {
      if (err) console.log("Error deleting thumbnail file:", err.message);

    }) +

      res.status(200).json({ message: "video deleted successfully" })
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "server error" })
  }
}

const updateVideo = async (req, res) => {
  try {
    const videoid = req.params.id;
    const { title, description, tags } = req.body;
    const video = await Video.findById(videoid);
    if (!video) {
      return res.status(404).json({ message: "video not found" })
    }
    if (video.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You Are Not Authorized to Update This Video" })
    }
    const updatedfields = {
      title: title || video.title,
      description: description || video.description,
      tags: tags ? tags.split(",").map((tag) => tag.trim()) : video.tags
    }
    const updatedvideo = await Video.findByIdAndUpdate(videoid, updatedfields,
      {
        new: true,
        runValidators: true
      });
    res.status(200).json({ message: "Video Updated Successfully", video: updatedvideo })
  } catch (err) {
    console.log(err)
    res.status(500).json({ message: "server error", err: err.message })
  }
}
const getVideoById = async (req, res) => {
  try {
    const videoId = req.params.id;
    const video = await Video.findById(videoId)
      .populate({
        path: 'comments',
        populate: {
          path: 'user',
          select: 'username profilepicture'
        }
      })

      .populate({
        path: 'user',
        select: 'username profilepicture subscribers'
      });
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }
    res.status(200).json({ video });
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
const likevideo = async (req, res) => {
  try {
    const videoid = req.params.id;
    const video = await Video.findById(videoid);
    if (!video) {
      return res.status(404).json({ message: "video not found" })
    }
    // Check if already liked
    if (video.likes.includes(req.user.id)) {
      //remove if already likes
      video.likes.pull(req.user.id)
    } else {
      video.likes.push(req.user.id)
      // Remove dislike if exists
      video.dislikes.pull(req.user.id);
    }
    await video.save();
    res.status(200).json({ message: "like status updated", video: video });

  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "internal server error", error: err.message })
  }
}
const dislikevideo = async (req, res) => {
  try {
    const videoid = req.params.id;
    const video = await Video.findById(videoid)
    if (video.dislikes.includes(req.user.id)) {
      video.dislikes.pull(req.user.id)
    } else {
      video.dislikes.push(req.user.id)
      video.likes.pull(req.user.id)
    }
    await video.save();
    res.status(200).json({ message: "dislike status updated ", video: video })

  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "internal server error", error: err.message })
  }
}
const increseview = async (req, res) => {
  try {
    const videoId = req.params.id;

    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.views = (video.views || 0) + 1;
    await video.save();

    res.status(200).json({ message: "View count incremented", views: video.views });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
const Myvideos = async (req, res) => {
  try {

    const currentuser = req.user.id;
    const videos = await Video.find({ user: currentuser }).populate('user', 'username profilepicture');
    res.status(200).json({ message: 'My Videos founded', videos: videos })
  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "internal server error", message: err.message })
  }
}
const likedvideos = async (req, res) => {
  try {
    const likedvideo = await Video.find({ likes: req.user.id }).populate('user', 'username profilepicture')
    res.status(200).json({ message: 'got liked videos', likedvideos: likedvideo })

  } catch (err) {
    console.log(err.message)
    res.status(500).json({ message: "internal server error", message: err.message })
  }
}

module.exports = { uploadVideo, getAllVideos, updateVideo, deleteVideo, getVideoById, likevideo, dislikevideo, increseview, Myvideos, likedvideos }
