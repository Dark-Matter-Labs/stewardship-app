"use client";

import { useEffect, useState } from "react";

/** Shows a timestamp in the reader's time zone, which the server cannot know. */
export default function LocalTime({ value }: { value: string }) {
  const [local, setLocal] = useState<string>();
  useEffect(() => setLocal(new Date(value).toString()), [value]);
  return <time dateTime={value}>{local}</time>;
}
