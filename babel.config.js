module.exports = function (api) {
  return {
    presets: [
      [
        "@babel/preset-env",
        {
          targets: { rhino: "1.9.1" },
          modules: false,
        },
      ],
      "@babel/preset-typescript",
    ],
    retainLines: true,
    compact: false,
  };
};
