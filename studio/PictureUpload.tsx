import { Button, Stack } from "@sanity/ui";
import { useRef } from "react";
import { useSource, type ArrayOfObjectsInputProps } from "sanity";

const NoFunctions = () => null;

/** One button to choose one or more pictures at once, without a window for each. */
export default function PictureUpload(props: ArrayOfObjectsInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const assetSource = useSource().form.image.assetSources.find((s) => s.Uploader);

  const upload = (files: FileList | null) => {
    if (!assetSource) return;
    for (const file of files ?? []) props.onSelectFile?.({ assetSource, schemaType: props.schemaType.of[0], file });
  };

  return (
    <Stack gap={2}>
      {props.renderDefault({ ...props, arrayFunctions: NoFunctions })}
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
      <Button mode="ghost" text="Choose pictures" disabled={props.readOnly} onClick={() => input.current?.click()} />
    </Stack>
  );
}
