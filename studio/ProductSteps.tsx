import { Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { useEffect, useRef } from "react";
import { set, useClient, type ObjectInputProps, type Reference, type SlugValue } from "sanity";

interface Product {
  _id?: string;
  name?: string;
  category?: Reference;
  summary?: string;
  slug?: SlugValue;
}

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A product that has a description gets its page address from its name, so nobody has to think of one. */
function useAddress({ value, onChange, readOnly }: ObjectInputProps) {
  const client = useClient({ apiVersion: "2026-12-01" });
  const { _id = "", name, summary, slug } = (value ?? {}) as Product;
  const wanted = !readOnly && summary?.trim() && !slug?.current ? slugify(name ?? "") : "";

  useEffect(() => {
    if (!wanted) return;
    let stop = false;
    const wait = setTimeout(async () => {
      const id = _id.replace(/^drafts\./, "");
      const taken = await client.fetch<string[]>('*[_type == "product" && defined(slug.current) && !(_id in [$id, "drafts." + $id])].slug.current', { id });
      let address = wanted;
      for (let n = 2; taken.includes(address); n++) address = `${wanted}-${n}`;
      if (!stop) onChange(set({ _type: "slug", current: address }, ["slug"]));
    }, 1000);
    return () => {
      stop = true;
      clearTimeout(wait);
    };
  }, [wanted, _id, client, onChange]);
}

/** The product form as short steps in one place. Only the first is needed; Next leads to the others. */
export default function ProductSteps(props: ObjectInputProps) {
  const { groups, onFieldGroupSelect, value } = props;
  const top = useRef<HTMLDivElement>(null);
  useAddress(props);

  const steps = groups.filter((g) => g.name !== "all-fields");
  const index = steps.findIndex((g) => g.selected);
  const next = index < 0 ? undefined : steps[index + 1];
  const { name, category } = (value ?? {}) as Product;
  const ready = Boolean(name?.trim() && category?._ref);

  const open = (step: string) => {
    onFieldGroupSelect(step);
    top.current?.scrollIntoView({ block: "start" });
  };

  return (
    <Stack gap={5} ref={top}>
      <Flex gap={1} wrap="wrap">
        {steps.map((g, i) => (
          <Button key={g.name} mode="bleed" fontSize={1} padding={3} selected={i === index} aria-current={i === index ? "step" : undefined} text={`${i + 1}. ${g.title}`} onClick={() => open(g.name)} />
        ))}
      </Flex>
      {props.renderDefault({ ...props, groups: [] })}
      <Card borderTop paddingTop={4}>
        <Flex align="center" justify="space-between" gap={4} wrap="wrap">
          <Text size={1} muted>
            {!ready ? "Fill in the name, category and sub-category first." : next ? "Press Publish to put it on the website, or Next to add more." : "That is everything. Press Publish to put it on the website."}
          </Text>
          {next && <Button tone="primary" padding={3} text={`Next: ${next.title}`} onClick={() => open(next.name)} />}
        </Flex>
      </Card>
    </Stack>
  );
}
