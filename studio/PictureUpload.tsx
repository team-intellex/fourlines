import { Button, Stack, Text } from "@sanity/ui";
import { useEffect, useRef } from "react";
import { useSource, type ArrayOfObjectsInputProps } from "sanity";

const NoFunctions = () => null;

/** One button to choose one or more pictures at once, without a window for each. */
export default function PictureUpload(props: ArrayOfObjectsInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLDivElement>(null);
  const added = useRef(false);
  const count = props.value?.length ?? 0;
  const assetSource = useSource().form.image.assetSources.find((s) => s.Uploader);

  const upload = (files: FileList | null) => {
    if (!assetSource) return;
    added.current = true;
    for (const file of files ?? []) props.onSelectFile?.({ assetSource, schemaType: props.schemaType.of[0], file });
  };

  // New pictures come last: in a long list, go to them.
  useEffect(() => {
    const list = button.current?.previousElementSibling as HTMLElement | null;
    if (added.current && list) {
      list.style.scrollMarginBottom = "100px";
      list.scrollIntoView({ block: "end", behavior: "smooth" });
    }
    added.current = false;
  }, [count]);

  return (
    <Stack gap={2}>
      {props.renderDefault({ ...props, arrayFunctions: NoFunctions })}
      {/* Stays in sight below a long list. */}
      <div ref={button} style={{ position: "sticky", bottom: 0, zIndex: 200, display: "grid", gap: 10, paddingBlock: 8, background: "var(--card-bg-color)" }}>
        {count > 8 && <Text size={1} muted align="center">Click a picture to name it. Drag it by the dots in its corner to move it. Press … to remove it.</Text>}
        <Button mode="ghost" text="Choose pictures" disabled={props.readOnly} onClick={() => input.current?.click()} />
      </div>
      <input
        ref={input}
        type="file"
        accept="image/png,image/webp,image/jpeg"
        multiple
        hidden
        onChange={(e) => {
          upload(e.currentTarget.files);
          e.currentTarget.value = "";
        }}
      />
    </Stack>
  );
}
