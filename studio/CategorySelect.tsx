import { Button, Card, Flex, Select, Stack, Text, TextInput } from "@sanity/ui";
import { useEffect, useId, useState } from "react";
import { set, unset, useClient, type ObjectInputProps, type Reference } from "sanity";
import { usePaneRouter } from "sanity/structure";
import { DIVISIONS } from "./divisions";

interface SubCategory {
  _id: string;
  name: string;
  division: string;
}

const ADD = "add-new";

/**
 * One of the four categories (the website's divisions), then a sub-category in it, or a new one.
 * Only the sub-category is saved on the product: it knows its own division.
 */
export default function CategorySelect({ value, onChange, readOnly, elementProps }: ObjectInputProps<Reference>) {
  const client = useClient({ apiVersion: "2026-12-01" });
  const id = useId();
  const here = usePaneRouter().routerPanesState[0]?.[0]?.id;
  const [all, setAll] = useState<SubCategory[]>();
  const [picked, setPicked] = useState<string>();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const request = client
      .withConfig({ perspective: "published" })
      .observable.fetch<SubCategory[]>('*[_type == "category" && defined(name)] | order(coalesce(position, 9999) asc, name asc) {_id, name, division}')
      .subscribe(setAll);
    return () => request.unsubscribe();
  }, [client]);

  // What the product has comes first, then what was picked here, then the list it was opened from.
  const saved = all?.find((c) => c._id === value?._ref)?.division;
  const division = saved ?? picked ?? DIVISIONS.find((d) => d.value === here)?.value ?? "";
  const choices = all?.filter((c) => c.division === division) ?? [];
  const wanted = name.trim().replace(/\s+/g, " ");

  const choose = (ref: string) => onChange(ref ? set({ _type: "reference", _ref: ref }) : unset());

  const stopAdding = () => {
    setAdding(false);
    setName("");
    setFailed(false);
  };

  const changeDivision = (next: string) => {
    setPicked(next);
    stopAdding();
    // A sub-category belongs to one category, so the old one no longer fits.
    if (value?._ref) onChange(unset());
  };

  const add = async () => {
    if (!wanted || !division || saving) return;
    const same = choices.find((c) => c.name.toLowerCase() === wanted.toLowerCase());
    if (same) {
      choose(same._id);
      return stopAdding();
    }
    setSaving(true);
    setFailed(false);
    try {
      const made = { _id: crypto.randomUUID(), name: wanted, division };
      await client.create({ _type: "category", ...made });
      setAll((list) => [...(list ?? []), made]);
      choose(made._id);
      stopAdding();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack gap={4}>
      <Select {...elementProps} value={all ? division : ""} disabled={readOnly || !all || saving} onChange={(e) => changeDivision(e.currentTarget.value)}>
        <option value="" disabled>
          {all ? "Choose a category" : "Loading…"}
        </option>
        {DIVISIONS.map((d) => (
          <option key={d.value} value={d.value}>
            {d.title}
          </option>
        ))}
      </Select>

      <Stack gap={3}>
        <Text as="label" htmlFor={`${id}-sub`} size={1} weight="medium">
          Sub-category
        </Text>
        <Select
          id={`${id}-sub`}
          value={adding ? ADD : all ? (value?._ref ?? "") : ""}
          disabled={readOnly || !division || !all || saving}
          onChange={(e) => {
            const next = e.currentTarget.value;
            if (next === ADD) return setAdding(true);
            stopAdding();
            choose(next);
          }}
        >
          <option value="">{division ? "Choose a sub-category" : "Choose a category first"}</option>
          {choices.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
          {division && <option value={ADD}>+ Add a new sub-category</option>}
        </Select>

        {adding && (
          <Card border radius={2} padding={3}>
            <Stack gap={3}>
              <Text as="label" htmlFor={`${id}-new`} size={1} weight="medium">
                Name of the new sub-category
              </Text>
              <Flex gap={2}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <TextInput
                    id={`${id}-new`}
                    autoFocus
                    value={name}
                    disabled={saving}
                    onChange={(e) => setName(e.currentTarget.value)}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter") return;
                      e.preventDefault();
                      add();
                    }}
                  />
                </div>
                <Button tone="primary" padding={3} text={saving ? "Adding…" : "Add"} disabled={!wanted || saving} onClick={add} />
                <Button mode="bleed" padding={3} text="Cancel" disabled={saving} onClick={stopAdding} />
              </Flex>
              {failed && (
                <Card tone="critical" padding={3} radius={2}>
                  <Text size={1}>It could not be added. Check your internet connection and press Add again.</Text>
                </Card>
              )}
            </Stack>
          </Card>
        )}
      </Stack>
    </Stack>
  );
}
