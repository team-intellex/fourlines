import { useColorSchemeValue, type FieldProps } from "sanity";

/** Says under the field itself what is missing (red) or could be better (amber). */
export default function FieldWithMessage(props: FieldProps) {
  const color = useColorSchemeValue() === "dark" ? { error: "#ff8a80", warning: "#f5b84b" } : { error: "#c81e1e", warning: "#a15c07" };
  return (
    <div>
      {props.renderDefault(props)}
      {props.validation
        .map((v) => v.level !== "info" && (
          <p key={v.message} style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.45, fontWeight: 500, color: color[v.level] }}>
            {v.message}
          </p>
        ))}
    </div>
  );
}
