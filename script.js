const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const filterSelect = document.getElementById("filter");
const gallery = document.getElementById("gallery");

// Start webcam
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => video.srcObject = stream)
  .catch(err => console.error("Webcam access error:", err));

// Apply live filter
filterSelect.addEventListener("change", () => {
  video.style.filter = filterSelect.value;
});

// Capture photo
document.getElementById("capture").addEventListener("click", () => {
  ctx.filter = filterSelect.value;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Add photo to gallery
  const img = new Image();
  img.src = canvas.toDataURL("image/png");
  gallery.appendChild(img);
});

// Download photo
document.getElementById("download").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "photo.png";
  link.href = canvas.toDataURL();
  link.click();
});
