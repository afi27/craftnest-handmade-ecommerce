import prisma from "../config/prisma.js";

export const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    const contactMessage = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone?.trim() || null,
        message: message.trim(),
      },
    });

    return res.status(201).json({
      success: true,
      message: "Contact message sent successfully.",
      data: contactMessage,
    });
  } catch (error) {
    next(error);
  }
};

export const getContactMessages = async (req, res, next) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Contact messages fetched successfully.",
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteContactMessage = async (req, res, next) => {
  try {
    const messageId = Number(req.params.id);

    if (!messageId) {
      return res.status(400).json({
        success: false,
        message: "Valid message ID is required.",
      });
    }

    const existingMessage = await prisma.contactMessage.findUnique({
      where: {
        id: messageId,
      },
    });

    if (!existingMessage) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    await prisma.contactMessage.delete({
      where: {
        id: messageId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Contact message deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};