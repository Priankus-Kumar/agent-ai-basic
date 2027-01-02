  import mongoose from "mongoose";

  const ConversationSchema = new mongoose.Schema(
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User is required"],
        index: true,
      },
      title: {
        type: String,
        trim: true,
        default: "New Conversation",
        maxlength: [100, "Title must be at most 100 characters"],
      },
    },
    {
      timestamps: true,
    }
  );

  const Conversation = mongoose.model("Conversation", ConversationSchema);

  export default Conversation;
