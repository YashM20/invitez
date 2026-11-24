// Extracted from templates/mountain/raw/demo.html
// <script>

typeof document < "u" && (window.process = {
  ...window.process,
  env: {
    ...window.process?.env,
    NODE_ENV: "production"
  }
});
