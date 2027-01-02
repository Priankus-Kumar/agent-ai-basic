import mongoose from "mongoose";
import Conversation from "../models/conversation.model.js";
import Message from "../models/msg.model.js";

const findConversation = (conversationId) =>
  Conversation.findById(conversationId);

const isOwnedByUser = (conversation, userId) =>
  String(conversation.user) === String(userId);

export const userConversationController = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      user: req.user.userId,
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      message: "Conversations fetched successfully",
      data: conversations,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch conversations",
      error: error.message,
    });
  }
};

export const getMessageController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid conversation ID" });
    }

    const conversation = await findConversation(id);

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found",
        error: "No conversation exists with this ID",
      });
    }

    if (!isOwnedByUser(conversation, req.user.userId)) {
      return res.status(403).json({
        message: "Forbidden",
        error: "This conversation does not belong to the authenticated user",
      });
    }

    const messages = await Message.find({ conversation: id }).sort({
      createdAt: 1,
    });

    return res.status(200).json({
      message: "Messages fetched successfully",
      data: messages,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch messages",
      error: error.message,
    });
  }
};

export const SendMsgController = async (req, res) => {
  try {
    const { id } = req.params;
    const content = req.body?.content ?? req.body?.message;

    if (typeof content !== "string" || !content.trim()) {
      return res.status(400).json({ message: "Message content is required" });
    }

    let conversation;

    if ( id === String(req.user.userId)) {
      const title = content.trim().slice(0, 100);
      conversation = await Conversation.create({
        user: req.user.userId,
        title,
      });
    } else {
      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ message: "Invalid conversation ID" });
      }

      conversation = await findConversation(id);

      if (!conversation) {
        return res.status(404).json({
          message: "Conversation not found",
          error: "No conversation exists with this ID",
        });
      }

      if (!isOwnedByUser(conversation, req.user.userId)) {
        return res.status(403).json({
          message: "Forbidden",
          error: "This conversation does not belong to the authenticated user",
        });
      }
    }

    const userMessage = await Message.create({
      conversation: conversation._id,
      role: "user",
      content: content.trim(),
    });

    const assistantMessage = await Message.create({
      conversation: conversation._id,
      role: "assistant",
      content: "I received your message.",
    });

    await Conversation.findByIdAndUpdate(conversation._id, {
      updatedAt: new Date(),
    });

    return res.status(201).json({
      message: "Message sent successfully",
      data: {
        conversation,
        userMessage,
        assistantMessage,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to send message",
      error: error.message,
    });
  }
};
