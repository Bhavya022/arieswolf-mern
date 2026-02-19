import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true }
  },
  { _id: false }
);

const websiteContentSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    mission: { type: String, required: true },
    vision: { type: String, required: true },
    services: { type: [serviceSchema], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("WebsiteContent", websiteContentSchema);
