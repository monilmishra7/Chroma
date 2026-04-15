export async function extractColors(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageUrl;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);

      const imageData = ctx
        .getImageData(0, 0, canvas.width, canvas.height)
        .data;

      const colorMap = {};

      // STEP 1: collect colors
      for (let i = 0; i < imageData.length; i += 40) {
        let r = imageData[i];
        let g = imageData[i + 1];
        let b = imageData[i + 2];

        // ❌ ignore very dark
        if (r < 30 && g < 30 && b < 30) continue;

        // ❌ ignore very light
        if (r > 225 && g > 225 && b > 225) continue;

        // ❌ ignore dull grey colors
        if (Math.abs(r - g) < 15 && Math.abs(g - b) < 15) continue;

        // 🔧 group similar colors
        r = Math.round(r / 30) * 30;
        g = Math.round(g / 30) * 30;
        b = Math.round(b / 30) * 30;

        const key = `${r},${g},${b}`;
        colorMap[key] = (colorMap[key] || 0) + 1;
      }

      // STEP 2: sort by frequency
      const sorted = Object.entries(colorMap).sort(
        (a, b) => b[1] - a[1]
      );

      // STEP 3: remove similar colors
      const uniqueColors = [];

      function isSimilar(c1, c2) {
        const diff = Math.sqrt(
          Math.pow(c1[0] - c2[0], 2) +
            Math.pow(c1[1] - c2[1], 2) +
            Math.pow(c1[2] - c2[2], 2)
        );
        return diff < 80;
      }

      for (let [rgb] of sorted) {
        const [r, g, b] = rgb.split(",").map(Number);

        let similar = false;

        for (let c of uniqueColors) {
          if (isSimilar(c, [r, g, b])) {
            similar = true;
            break;
          }
        }

        if (!similar) {
          uniqueColors.push([r, g, b]);
        }

        if (uniqueColors.length >= 6) break;
      }

      // STEP 4: convert to HEX
      const finalColors = uniqueColors.map(([r, g, b]) => {
        return (
          "#" +
          [r, g, b]
            .map((x) => x.toString(16).padStart(2, "0"))
            .join("")
        );
      });

      resolve(finalColors);
    };
  });
}