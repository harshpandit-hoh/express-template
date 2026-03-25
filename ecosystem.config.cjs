module.exports = {
  apps: [
    {
      name: "gemini-tunnel",
      script: "dist/index.js",
      watch: false,
      env: {
        MODEL_TO_BE_USED: "gemini",
        GOOGLE_API_KEY: "gemini api key from aistudio.google.com",,
        OPENAI_API_KEY:
          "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",
        PORT: 3009,
      },
    },
  ],
};
