import mongoose from "mongoose";

const chatMemberSchema = new mongoose.Schema(
  {
    chatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    unreadCount: {
      type: Number,
      default: 0,
    },

    lastReadAt: {
      type: Date,
    },

    role: {
      type: String,
      enum: ["member", "admin"],
      default: "member",
    },
  },
  { timestamps: true }
);

chatMemberSchema.index({ chatId: 1, userId: 1 }, { unique: true });

const ChatMember = mongoose.model("ChatMember", chatMemberSchema);

export default ChatMember;