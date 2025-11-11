import React from "react";
import CryptoJS from "crypto-js";

const HashComponent = () => {
  const inputString = "your_string_here";
  const sha1Hash = CryptoJS.SHA1(inputString).toString();

  return (
    <div>
      <h3>SHA-1 Hash:</h3>
      <p>{sha1Hash}</p>
    </div>
  );
};

export default HashComponent;
