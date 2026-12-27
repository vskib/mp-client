// Colours come from the variables in index.css, so the light theme only swaps those.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: v("bg"),
        bg2: v("bg2"),
        card: v("card"),
        fg: v("fg"),
        brand: v("brand"),
        brand2: v("brand2"),
        muted: v("muted"),
        line: v("line"),
      },
      fontFamily: {
        display: ["Anybody", "system-ui", "sans-serif"],
        sans: ["Atkinson Hyperlegible Next", "system-ui", "sans-serif"],
      },
    },
  },
};
