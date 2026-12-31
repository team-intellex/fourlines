import { Button, Heading, Stack, Text } from "@sanity/ui";
import { useEffect, useRef } from "react";
import { useSource, type ArrayOfObjectsInputProps, type ObjectSchemaType } from "sanity";

const NoFunctions = () => null;

/** One button to choose one or more pictures at once, without a window for each. */
export default function PictureUpload(props: ArrayOfObjectsInputProps) {
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const added = useRef(false);
  const count = props.value?.length ?? 0;
  const isGallery = (props.schemaType.of[0] as ObjectSchemaType).fields.some((field) => field.name === "caption");
  const unnamed = isGallery && props.value?.some((picture) => !(picture as { caption?: string }).caption?.trim());
  const assetSource = useSource().form.image.assetSources.find((s) => s.Uploader);

  const upload = (files: FileList | null) => {
    if (!assetSource) return;
    added.current = true;
    for (const file of files ?? []) props.onSelectFile?.({ assetSource, schemaType: props.schemaType.of[0], file });
  };

  // New pictures come last: in a long list, go to them.
  useEffect(() => {
    if (added.current) end.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    added.current = false;
  }, [count]);

  const add = <Button tone="primary" text={count ? "+ Add new pictures" : "+ Add pictures"} disabled={props.readOnly} onClick={() => input.current?.click()} />;
  const bar = { position: "sticky", zIndex: 200, display: "grid", gap: 10, paddingBlock: 8, background: "var(--card-bg-color)" } as const;

  return (
    <Stack gap={2}>
      {/* The Gallery is long: its heading stays in place and only the pictures scroll. */}
      {isGallery && (
        <div style={{ ...bar, top: 0, gap: 16, marginTop: -33, paddingBlock: "24px 16px" }}>
          <Heading as="h1" size={3}>
            Gallery
          </Heading>
          <Text size={1} muted>
            The pictures visitors see on the Gallery page of the website.
          </Text>
          {add}
          <Text size={1} muted={!unnamed} weight={unnamed ? "semibold" : "regular"}>
            {unnamed ? "The new pictures are yellow. Click each one to give it a name, then press Publish." : "Click a picture to rename it, drag its dots to move it, or press … to remove it."}
          </Text>
        </div>
      )}
      {props.renderDefault({ ...props, arrayFunctions: NoFunctions })}
      <div ref={end} style={isGallery ? { display: "grid", paddingBlock: 8 } : { ...bar, bottom: 0 }}>
        {add}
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
