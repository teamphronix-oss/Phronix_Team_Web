import { icons, Sparkles } from "lucide-react";

export default function AnyIcon({ name, ...props }) {
  const Icon = icons[name] || Sparkles;
  return <Icon {...props} />;
}
