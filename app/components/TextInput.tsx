import IconButton from "./IconButton";

export default function TextInput({ id, label, value, onChange, error, type = "text" }: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error: string;
  type?: string;
}) {
  return (
    <div className="input-group">
      <label className="sr-only" htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={label} autoComplete={type === "email" ? "email" : "given-name"} required aria-required="true" aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        <IconButton className="input-submit" type="submit" icon="/assets/arrow-up.svg" label={`Continue after entering ${label.toLowerCase()}`} iconWidth={12} iconHeight={15} />
      </div>
      {error && <p className="error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}
