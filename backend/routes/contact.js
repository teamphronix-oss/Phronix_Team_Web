import { Router } from "express";
import { body, validationResult } from "express-validator";
import rateLimit from "express-rate-limit";
import multer from "multer";

import {
  createContactMessage,
  listContactMessages,
  deleteContactMessage,
  deleteAllContactMessages,
} from "../models/ContactMessage.js";

import requireAdmin from "../middleware/requireAdmin.js";
import { sendMail } from "../config/resend.js";

const router = Router();

// ─────────────────────────────────────────────
// RATE LIMIT
// ─────────────────────────────────────────────

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    message: "Too many messages sent. Please try again later.",
  },
});

// ─────────────────────────────────────────────
// FORM PARSING + OPTIONAL ATTACHMENT
// ─────────────────────────────────────────────
// The website submits multipart/form-data, which express.json() ignores.
// The file stays in memory and is only attached to the notification email.

const MAX_ATTACHMENT_MB = 5;
const ALLOWED_ATTACHMENT = /\.(pdf|docx?|jpe?g|png)$/i;

const attachmentUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_ATTACHMENT_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_ATTACHMENT.test(file.originalname)) {
      return cb(new Error("Attach a PDF, DOC, DOCX, JPG, or PNG file."));
    }
    cb(null, true);
  },
});

function parseContactForm(req, res, next) {
  attachmentUpload.single("file")(req, res, (err) => {
    if (err) {
      const message =
        err.code === "LIMIT_FILE_SIZE"
          ? `Attachment must be ${MAX_ATTACHMENT_MB}MB or smaller.`
          : err.message || "Could not process the attachment.";
      return res.status(400).json({ message });
    }
    next();
  });
}

// ─────────────────────────────────────────────
// VALIDATION
// ─────────────────────────────────────────────

const validators = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required."),

  body("email")
    .trim()
    .isEmail()
    .withMessage("A valid email is required."),

  body("phone")
    .optional({ checkFalsy: true })
    .matches(/^[+\d][\d\s-]{7,15}$/)
    .withMessage("Phone number looks invalid."),

  body("projectType")
    .optional({ checkFalsy: true }),

  body("budget")
    .optional({ checkFalsy: true }),

  body("timeline")
    .optional({ checkFalsy: true }),

  body("contactMethod")
    .optional({ checkFalsy: true }),

  body("message")
    .trim()
    .isLength({ min: 10 })
    .withMessage("Message is too short."),
];

// ─────────────────────────────────────────────
// ADMIN   LIST CONTACT MESSAGES
// ─────────────────────────────────────────────

router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const messages = await listContactMessages();

    res.json({
      messages,
    });
  } catch (err) {
    console.error("Contact messages load error:", err);
    next(err);
  }
});

// ─────────────────────────────────────────────
// ADMIN   DELETE ONE CONTACT MESSAGE
// ─────────────────────────────────────────────

router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    await deleteContactMessage(req.params.id);

    res.json({
      ok: true,
      message: "Enquiry deleted.",
    });
  } catch (err) {
    console.error("Contact message delete error:", err);
    next(err);
  }
});

// ─────────────────────────────────────────────
// ADMIN   DELETE ALL CONTACT MESSAGES
// ─────────────────────────────────────────────

router.delete("/", requireAdmin, async (req, res, next) => {
  try {
    await deleteAllContactMessages();

    res.json({
      ok: true,
      message: "All enquiries deleted.",
    });
  } catch (err) {
    console.error("All contact messages delete error:", err);
    next(err);
  }
});

// ─────────────────────────────────────────────
// PUBLIC   SUBMIT CONTACT FORM
// ─────────────────────────────────────────────

router.post(
  "/",
  contactLimiter,
  parseContactForm,
  validators,
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          message: errors.array()[0].msg,
          errors: errors.array(),
        });
      }

      const {
        name,
        email,
        phone,
        projectType,
        budget,
        timeline,
        contactMethod,
        message,
      } = req.body;

      const attachmentName = req.file?.originalname || "";

      // Save the contact message with fallbacks
      const saved = await createContactMessage({
        name,
        email,
        phone: phone || "",
        projectType: projectType || "General Enquiry",
        budget: budget || "Not Specified",
        timeline: timeline || "Flexible",
        contactMethod: contactMethod || "Email",
        message,
        attachmentName,
      });

      // ─────────────────────────────────────────
      // EMAIL → PHRONIX
      // ─────────────────────────────────────────

      if (process.env.CONTACT_TO_EMAIL) {
        try {
          await sendMail({
            to: process.env.CONTACT_TO_EMAIL,
            from: "Phronix Contact Form <downloads@phronix.in>",

            subject: `New contact enquiry from ${name}`,

            text: `New contact enquiry received.

Name: ${name}
Email: ${email}
Phone: ${phone || " "}

Project Type: ${projectType}
Budget Range: ${budget}
Timeline: ${timeline}
Preferred Contact Method: ${contactMethod}

Message:
${message}

Attachment:
${attachmentName || "None"}

Message ID:
${saved.id}`,

            replyTo: email,

            ...(req.file
              ? {
                  attachments: [
                    {
                      filename: attachmentName,
                      content: req.file.buffer.toString("base64"),
                    },
                  ],
                }
              : {}),
          });

          console.log("Phronix enquiry notification sent.");
        } catch (emailError) {
          console.error(
            "Phronix notification email failed:",
            emailError.message
          );
        }
      }

      // ─────────────────────────────────────────
      // EMAIL → CUSTOMER CONFIRMATION
      // ─────────────────────────────────────────

      try {
        await sendMail({
          to: email,
          from: "Phronix Team <downloads@phronix.in>",

          subject: "We received your enquiry   Phronix",

          text: `Hi ${name},

Thank you for reaching out to Phronix.

We have received your enquiry successfully. Our team will review your requirements and get back to you within one business day.

Your enquiry details:

Project Type: ${projectType}
Budget Range: ${budget}
Timeline: ${timeline}
Preferred Contact Method: ${contactMethod}

If you need to provide any additional information, you can reply directly to this email.

Regards,
Phronix Team`,

          replyTo: process.env.CONTACT_TO_EMAIL,
        });

        console.log("Customer confirmation email sent.");
      } catch (emailError) {
        console.error(
          "Customer confirmation email failed:",
          emailError.message
        );
      }

      // ─────────────────────────────────────────
      // SUCCESS
      // ─────────────────────────────────────────

      res.status(201).json({
        ok: true,
        id: saved.id,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;