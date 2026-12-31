import { Select } from "@sanity/ui";
import { useEffect, useState } from "react";
import { set, unset, useClient, type ObjectInputProps, type Reference } from "sanity";
import { usePaneRouter } from "sanity/structure";
import { DIVISIONS } from "./divisions";

interface Category {
  _id: string;
  name: string;
  division: string;
}

/** The category as one plain dropdown, the division you are working in first. */
export default function CategorySelect({ value, onChange, readOnly, elementProps }: ObjectInputProps<Reference>) {
  const client = useClient({ apiVersion: "2026-12-01" });
  const [categories, setCategories] = useState<Category[]>();
  const here = usePaneRouter().routerPanesState[0]?.[0]?.id;

  useEffect(() => {
    const request = client
      .withConfig({ perspective: "published" })
      .observable.fetch<Category[]>('*[_type == "category" && defined(name)] | order(coalesce(position, 9999) asc, name asc) {_id, name, division}')
      .subscribe(setCategories);
    return () => request.unsubscribe();
  }, [client]);

  return (
    <Select
      {...elementProps}
      value={categories ? (value?._ref ?? "") : ""}
      disabled={readOnly || !categories}
      onChange={(e) => onChange(e.currentTarget.value ? set({ _type: "reference", _ref: e.currentTarget.value }) : unset())}
    >
      <option value="">{categories ? "Choose a category" : "Loading…"}</option>
      {[...DIVISIONS]
        .sort((a, b) => Number(b.value === here) - Number(a.value === here))
        .map((d) => (
          <optgroup key={d.value} label={d.title}>
            {categories
              ?.filter((c) => c.division === d.value)
              .map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
          </optgroup>
        ))}
    </Select>
  );
}
