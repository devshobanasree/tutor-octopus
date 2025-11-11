import React, { memo } from "react";
import { MdAttachFile } from "react-icons/md";

const CloudinaryUploadWidget = memo(({ setImage, onlineRes }) => {
  var myWidget = window?.cloudinary?.createUploadWidget(
    {
      cloudName: "defgskoxv",
      uploadPreset: "x01b8cid",
    },
    (error, result) => {
      if (!error && result && result.event === "success") {
        console.log(
          "-----------------------------------upload image",
          result.info.url
        );
        setImage(result.info.url);
      }
    }
  );

  return (
    <>
      {onlineRes ? (
        <>
          <button
            type="button"
            className="btn btn-primary d-flex align-items-center"
            onClick={() => myWidget.open()}
          >
            Upload File or Link
            <MdAttachFile></MdAttachFile>
          </button>
        </>
      ) : (
        <button
          type="button"
          className="m-2 p-1 btn btn-link text-decoration-none btn-lg"
          onClick={() => myWidget.open()}
        >
          <MdAttachFile></MdAttachFile>
        </button>
      )}
    </>
  );
});

export default CloudinaryUploadWidget;
