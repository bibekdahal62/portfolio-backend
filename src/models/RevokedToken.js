import mongoose from "mongoose";

const revokedTokenSchema = mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamp: true,
  },
);

revokedTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 86400 });

export default mongoose.model("RevokedToken", revokedTokenSchema);
