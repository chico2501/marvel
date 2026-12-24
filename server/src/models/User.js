const { Schema, model } = require('mongoose');

const providerSchema = new Schema(
  {
    provider: {
      type: String,
      enum: ['google', 'microsoft'],
      required: true,
    },
    providerId: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
    },
    avatarUrl: {
      type: String,
    },
    passwordHash: {
      type: String,
      select: false,
    },
    providers: {
      type: [providerSchema],
      default: [],
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        const { passwordHash, ...rest } = ret;
        return rest;
      },
    },
  }
);

userSchema.index(
  { 'providers.provider': 1, 'providers.providerId': 1 },
  {
    unique: true,
    partialFilterExpression: { 'providers.providerId': { $exists: true } },
  }
);

module.exports = model('User', userSchema);
