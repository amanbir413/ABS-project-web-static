/* Product releases and contact destinations live here so every CTA stays in sync. */
window.AMANBIR = {
  contact: {
    github: "https://github.com/amanbir413",
    linkedin: "https://www.linkedin.com/in/amxn413/",
    email: "amanbir413@gmail.com"
  },
  products: [
    {
      id: "camgridlite", name: "CamGridLite", category: "Windows desktop application", platform: "Windows 10/11 · x64", status: "Available", version: "v1.0.6", accent: "lime", icon: "◫",
      tagline: "Your cameras. Your workspace. Almost no overhead.",
      summary: "Keep up to six RTSP camera feeds visible while you work, with flexible layouts and low memory use.",
      description: "An exceptionally lightweight Windows RTSP camera viewer for continuous monitoring without sacrificing system resources or workspace. Arrange up to six feeds in flexible layouts, resize the viewing window freely, and keep it always on top while you work.",
      download: { url: "https://drive.google.com/file/d/1fRQeBfYlNhFInTalYm9GvMPRVikKbeXT/view?usp=sharing", github: "https://github.com/amanbir413/CamGridLite", version: "v1.0.6", fileSize: "See release files", notes: "Release v1.0.6" },
      performance: [
        { title: "Five cameras · 2K", initial: "~1 GB", stable: "70–150 MB", label: "Stabilized after ~5 minutes" },
        { title: "Five cameras · 360p", initial: "~180 MB", stable: "20–40 MB", label: "Stabilized after ~5 minutes" }
      ],
      performanceNote: "Observed results from internal testing with five cameras. Actual memory usage varies depending on camera resolution, encoding, stream configuration and hardware.",
      capabilities: [
        ["Flexible layouts", "Choose 2×2, vertical or horizontal arrangements, with support for up to six RTSP streams."],
        ["Stay on top", "Keep the viewing window visible above other applications while you work."],
        ["Resize and place freely", "Shape the camera viewing window around your desktop and position it where it suits you."],
        ["Reliable stream handling", "Configure cameras, reconnect streams, use optional secondary streams and hardware decoding where available."],
        ["Local settings protection", "Camera settings are protected locally using Windows DPAPI."]
      ],
      specs: [
        ["Release version", "v1.0.6"], ["Operating system", "Windows 10 or Windows 11 · 64-bit x64"], ["Camera support", "Up to six RTSP streams"],
        ["Distribution", "Standalone executable and setup installer"], ["Standalone EXE", "97.01 MiB (101,746,397 bytes)"], ["Setup installer", "91.52 MiB (95,969,307 bytes)"],
        ["Dependencies", "No separate .NET or VLC installation required; required components are bundled."], ["Network", "Access to the RTSP cameras is required."], ["Executable file version", "1.0.0.0 (internal file version; release version is v1.0.6)"]
      ],
      faqs: [
        ["How were the memory figures measured?", "These are observed internal tests with five cameras. Stabilized usage was measured after approximately five minutes; your results can vary with camera streams and hardware."],
        ["Which cameras does CamGridLite support?", "CamGridLite is designed for RTSP camera streams, up to six simultaneous feeds."],
        ["Can I keep feeds above other windows?", "Yes. Always-on-top viewing is one of CamGridLite’s core workspace features."],
        ["Does it need separate .NET or VLC installs?", "No separate .NET or VLC installation is required; the release bundles the necessary components."]
      ]
    },
    {
      id: "tonerprint", name: "TonerPrint", category: "Android document editor & printing", platform: "Android 8.0+", status: "Early release", version: "v0.1.0", accent: "paper", icon: "▤",
      tagline: "Print smarter. Waste less. Keep every detail.",
      summary: "Edit documents, optimize toner use and print from one offline Android workspace.",
      description: "TonerPrint brings document editing, toner optimization and printing into one offline Android workspace. Work with Word, PowerPoint, PDFs and images, preserve crisp vector content while editing, enhance scanned pages and reduce toner consumption with specialized printing controls.",
      download: { url: "https://drive.google.com/file/d/134UJG3APhRsOHTspt79D3GqK2Fq11lcX/view?usp=sharing", github: "https://github.com/amanbir413/TonnerPrint-AmanbirLabs", version: "v0.1.0", fileSize: null, notes: "Early release v0.1.0" },
      specs: [
        ["Version", "v0.1.0"], ["Minimum Android", "Android 8.0 (Oreo) · API 26"], ["Target SDK", "Android 16 · API 36"],
        ["Architecture", "Android devices supported by the system printing framework"], ["Technology", "Kotlin · Jetpack Compose · Material Design 3"],
        ["Printing", "Android PrintManager"], ["PDF processing", "PDFBox Android"], ["Privacy", "Offline processing · no internet permission · no account"]
      ],
      faqs: [
        ["Which formats can I import?", "PDF, DOCX, PPTX and JPEG, PNG, WebP, BMP, HEIC/HEIF and GIF images. You can also send files using Android Open With or Share."],
        ["Does every edit stay vector-based?", "TonerPrint preserves vector information for supported operations. Operations requiring pixel processing use a separate high-resolution raster path."],
        ["How does toner optimization work?", "Adjust Fade, inversion, Scan Enhance and Region Mode can change document appearance before print. Results depend on the document and chosen settings."],
        ["Does TonerPrint upload my documents?", "No. Document processing is on-device and offline; no account or internet connection is required."],
        ["How do I print on both sides?", "Manual duplex guidance includes long-edge and short-edge options."]
      ]
    }
  ]
};
