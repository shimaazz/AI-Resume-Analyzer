import axios from "axios";
import pdfParse from "pdf-parse";
import fs from "fs";

const parsePDF = async (source) => {
  let dataBuffer;

  if (Buffer.isBuffer(source)) {
    dataBuffer = source;
  } else if (
    typeof source === "string" &&
    (source.startsWith("http://") || source.startsWith("https://"))
  ) {
    const response = await axios.get(source, {
      responseType: "arraybuffer",
    });

    dataBuffer = Buffer.from(response.data);
  } else if (typeof source === "string") {
    dataBuffer = fs.readFileSync(source);
  } else {
    throw new Error("Invalid PDF source: expected a Buffer, URL, or file path");
  }

  const data = await pdfParse(dataBuffer);

  return data.text;
};

export default parsePDF;
