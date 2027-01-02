import { Button, Card, Stack, Text } from "@sanity/ui";
import { useRef, useState } from "react";
import { insert, set, setIfMissing, useClient, type ArrayOfObjectsInputProps } from "sanity";

const NoFunctions = () => null;
const FILES = "image/png,image/webp,image/jpeg";

/**
 * The main picture and the gallery pictures, each with its own button. They are
 * one list: the website takes the first one as the main picture.
 */
export default function ProductPictures(props: ArrayOfObjectsInputProps) {
  const { value, members, readOnly, onChange } = props;
  const client = useClient({ apiVersion: "2026-12-01" });
  const mainInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"uploading" | "failed">();
  const main = value?.[0];
  const uploading = state === "uploading";

  const upload = async (file: File) => {
    const picture = await client.assets.upload("image", file, { filename: file.name });
    return { _type: "image", _key: crypto.randomUUID().slice(0, 12), asset: { _type: "reference", _ref: picture._id } };
  };

  const run = async (work: () => Promise<void>) => {
    if (uploading) return;
    setState("uploading");
    try {
      await work();
      setState(undefined);
    } catch {
      setState("failed");
    }
  };

  /** The old main picture stays until the new one is there. */
  const setMain = (file?: File) =>
    file &&
    run(async () => {
      const picture = await upload(file);
      onChange(main ? set(picture, [{ _key: main._key }]) : [setIfMissing([]), insert([picture], "before", [0])]);
    });

  const addToGallery = (files: File[]) =>
    run(async () => {
      for (const file of files) onChange([setIfMissing([]), insert([await upload(file)], "after", [-1])]);
    });

  return (
    <Stack gap={5}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          Main picture
        </Text>
        <Text size={1} muted>
          Shown on the product lists and large on the product’s page. Use a PNG or WebP with the background removed, about 1600 pixels wide.
        </Text>
        {main && props.renderDefault({ ...props, members: members.slice(0, 1), arrayFunctions: NoFunctions, onSelectFile: ({ file }) => void setMain(file) })}
        <Button tone="primary" text={uploading ? "Uploading…" : main ? "Change the main picture" : "+ Add the main picture"} disabled={readOnly || uploading} onClick={() => mainInput.current?.click()} />
      </Stack>

      <Stack gap={3}>
        <Text size={1} weight="semibold">
          Gallery pictures
        </Text>
        <Text size={1} muted>
          {main ? "More photos, shown in the Gallery box on the product’s page. Click a picture to say what it shows. Drag its dots “⠿” to change its position." : "Add the main picture first, then you can add more here."}
        </Text>
        {members.length > 1 &&
          props.renderDefault({
            ...props,
            members: members.slice(1),
            arrayFunctions: NoFunctions,
            onItemMove: ({ fromIndex, toIndex }) => props.onItemMove({ fromIndex: fromIndex + 1, toIndex: toIndex + 1 }),
            onSelectFile: ({ file }) => void addToGallery([file]),
          })}
        <Button tone="primary" text={uploading ? "Uploading…" : "+ Add gallery pictures"} disabled={readOnly || uploading || !main} onClick={() => galleryInput.current?.click()} />
      </Stack>

      {state === "failed" && (
        <Card tone="critical" padding={3} radius={2}>
          <Text size={1}>The picture could not be uploaded. Check your internet connection and try again.</Text>
        </Card>
      )}

      <input
        ref={mainInput}
        type="file"
        accept={FILES}
        aria-label="Main picture"
        hidden
        onChange={(e) => {
          setMain(e.currentTarget.files?.[0]);
          e.currentTarget.value = "";
        }}
      />
      <input
        ref={galleryInput}
        type="file"
        accept={FILES}
        aria-label="Gallery pictures"
        multiple
        hidden
        onChange={(e) => {
          addToGallery([...(e.currentTarget.files ?? [])]);
          e.currentTarget.value = "";
        }}
      />
    </Stack>
  );
}
