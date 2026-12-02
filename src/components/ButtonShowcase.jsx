import Button from "./Button.jsx";

const variations = [
  { id: 1, label: "Primary", variant: "primary" },
  { id: 2, label: "Secondary", variant: "secondary" },
  { id: 3, label: "Delete", variant: "danger" },
  { id: 4, label: "Small", variant: "primary", size: "sm" },
  { id: 5, label: "Large", variant: "secondary", size: "lg" },
  { id: 6, label: "Disabled", variant: "primary", disabled: true },
  { id: 7, label: "Add item", variant: "primary", icon: "+" },
  { id: 8, label: "Remove", variant: "danger", size: "sm", icon: "×", title: "Remove item" },
];

function describe({ variant, size = "md", disabled, icon }) {
  return [variant, size, disabled && "disabled", icon && "icon"].filter(Boolean).join(" · ");
}

function ButtonShowcase() {
  return (
    <div className="button-grid">
          {variations.map(({ id, ...props }) => (
            <div key={id} className="button-grid__cell">
              <Button {...props} onClick={() => console.log("Clicked", props.label)} />
              <code>{describe(props)}</code>
            </div>
          ))}
    </div>
  );
}

export default ButtonShowcase;
