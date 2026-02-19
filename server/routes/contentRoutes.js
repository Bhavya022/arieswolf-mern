import express from "express";
import WebsiteContent from "../models/WebsiteContent.js";

const router = express.Router();

const fallbackContent = {
  heroTitle: "Your trusted partner for Inbound & Outbound BPO Solutions.",
  heroSubtitle:
    "Professional BPO service provider offering tailored inbound and outbound processes for global clients.",
  mission:
    "To deliver high-quality outsourcing solutions that empower businesses to scale faster and serve customers better.",
  vision:
    "To become a trusted global name in customer support and business process outsourcing.",
  services: [
    {
      title: "Inbound Services",
      description: "Customer support, order management, and query resolution."
    },
    {
      title: "Outbound Services",
      description: "Tele-sales, lead generation, and customer follow-ups."
    },
    {
      title: "24/7 Multichannel Support",
      description: "Reliable chat, email, and voice support for your customers."
    }
  ]
};

router.get("/", async (_req, res) => {
  try {
    const existing = await WebsiteContent.findOne().sort({ createdAt: -1 });
    if (existing) {
      return res.json(existing);
    }

    const created = await WebsiteContent.create(fallbackContent);
    return res.json(created);
  } catch (error) {
    return res.status(500).json({
      message: "Unable to fetch website content",
      error: error.message
    });
  }
});

export default router;
