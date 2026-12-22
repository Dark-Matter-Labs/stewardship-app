"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Shows a timestamp in the reader's time zone, which the server cannot know. */
export default function LocalTime({ value }: { value: string }) {
  const local = useSyncExternalStore(
    subscribe,
    () => new Date(value).toString(),
    () => "",
  );
  return <time dateTime={value}>{local}</time>;
}
