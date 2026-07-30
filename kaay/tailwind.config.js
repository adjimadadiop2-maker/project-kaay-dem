export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        route: {
          night: "#12233A",
          sand: "#F6EFE3",
          ochre: "#C97A2B",
          teal: "#1F6F6B",
          clay: "#B4472C",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        body: ['"Inter"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
