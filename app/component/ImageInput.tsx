"use client";

import { useState } from "react";

export default function ImageInput({ label }: { label: string }) {
  const [filename, setFilename] = useState("no file chosen");

  return (
    <>
      <label htmlFor="image" className="custom-file-upload">
        {label}
      </label>
      <input
        type="file"
        id="image"
        name="image"
        accept="image/png, image/jpeg"
        onChange={(event) =>
          setFilename(event.target.files?.[0]?.name ?? "no file chosen")
        }
      />
      <div>{filename}</div>
    </>
  );
}
